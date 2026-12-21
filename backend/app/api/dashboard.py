from fastapi import APIRouter, Depends
from app.models import (
    Employee,
    StatusEnum,
    Tiktok,
    Fedex,
    Purchases,
    Deadline,
    Report,
    User,
)

from app.schemas import (
    DashboardEmployees,
    DashboardTiktok,
    DashboardActivityLog,
    DashboardReports,
)

from typing import List
from app.database import get_db
from sqlalchemy.orm import Session
from sqlalchemy import func, extract, Date, cast
from datetime import datetime, date, time

"""
GET /dashboard/employees
GET /dashboard/employees-per-dept

GET /dashboard/tiktok-lives
GET /dashboard/tiktok-applicants (with query param)

GET /dashboard/fedex

GET /dashboard/reports (query param ?month=October)
GET /dashboard/purchases
GET /dashboard/pending-deadlines

"""

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/employees", response_model=DashboardEmployees)
def get_employee_stats(db: Session = Depends(get_db)):
    active_count = (
        db.query(func.count(Employee.id))
        .filter(Employee.status == StatusEnum.ACTIVE)
        .scalar()
        or 0
    )

    count_per_dept = (
        db.query(Employee.employee_department, func.count(Employee.id))
        .filter(Employee.status == StatusEnum.ACTIVE)
        .group_by(Employee.employee_department)
        .all()
    )

    count_per_dept = {
        dept.value if hasattr(dept, "value") else str(dept): count
        for dept, count in count_per_dept
    }

    return DashboardEmployees(count_active=active_count, count_per_dept=count_per_dept)


@router.get("/tiktok", response_model=DashboardTiktok)
def get_tiktok_live_stats(db: Session = Depends(get_db)):

    total_lives = (
        db.query(func.count(Tiktok.id)).filter(Tiktok.no_applicants > 0).scalar() or 0
    )

    curr_month = datetime.now().month
    curr_year = datetime.now().year

    curr_month_applicants = (
        db.query(func.sum(Tiktok.no_applicants))
        .filter(
            extract("month", Tiktok.live_date) == curr_month,
            extract("year", Tiktok.live_date) == curr_year,
        )
        .scalar()
        or 0
    )

    monthly_applicants_query = (
        db.query(
            extract("month", Tiktok.live_date).label("month"),
            func.sum(Tiktok.no_applicants),
        )
        .filter(extract("year", Tiktok.live_date) == curr_year)
        .group_by("month")
        .all()
    )

    month_names = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
    ]

    monthly_applicants = {
        month_names[int(m_num) - 1]: total for m_num, total in monthly_applicants_query
    }

    return DashboardTiktok(
        count_tiktok_lives=total_lives,
        count_applicants=sum(monthly_applicants.values()),
        count_applicants_per_month=monthly_applicants,
        count_applicants_current_month=curr_month_applicants,
    )


@router.get("/recent-activity", response_model=List[DashboardActivityLog])
def get_recent_activity(db:Session = Depends(get_db)):

    today = date.today() 

    recent_activity = db.query(
        Report
    ).filter(
        cast(Report.date, Date) == today
    ).order_by(
        Report.id.desc()
    ).limit(5).all()

    if not recent_activity:
        return []

    return recent_activity

@router.get("/reports", response_model=DashboardReports)
def get_reports(db: Session = Depends(get_db)):
    
    # Hardcoded to test
    
    current_month = datetime.now().month
    current_year = datetime.now().year

    # Use func.month() and func.year()
    reports_resolved = db.query(func.count(Report.id)).filter(
        func.month(Report.date) == current_month,
        func.year(Report.date) == current_year
    ).scalar() or 0

    purchases = db.query(func.count(Purchases.id)).filter(
        func.month(Purchases.purchase_date) == current_month,
        func.year(Purchases.purchase_date) == current_year
    ).scalar() or 0

    pending_deadlines = db.query(func.count(Deadline.id)).filter(
        Deadline.completed == False,
        func.month(Deadline.due_date) == current_month,
        func.year(Deadline.due_date) == current_year
    ).scalar() or 0

    return DashboardReports(
        count_reports=reports_resolved,
        count_purchases=purchases,
        pending=pending_deadlines,
    )


@router.get("/purchases-chart")
def get_monthly_purchases(db:Session = Depends(get_db)):
    year = datetime.now().year

    monthly_purchases_query = db.query(
        extract('month', Purchases.purchase_date).label('month'),
        func.count(Purchases.id)
    ).filter(
        extract('year', Purchases.purchase_date) == year
    ).group_by('month').all()

    month_names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    
    monthly_purchases = {month:0 for month in month_names}
    
    for m_num, count in monthly_purchases_query:
        month_name = month_names[int(m_num) - 1]
        monthly_purchases[month_name] = count
        
        
    return monthly_purchases
    
    


@router.get("/activities-chart")
def get_activities_chart(db: Session = Depends(get_db)):
    year = datetime.now().year
    monthly_activities_query = (
        db.query(extract('month', Report.date).label('month'), func.count(Report.id))
        .filter(extract('year', Report.date) == year)
        .group_by('month')
        .all()
    )
    month_names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    monthly_activities = {month:0 for month in month_names}

    for m_num, count in monthly_activities_query:
        month_name = month_names[int(m_num) - 1]
        monthly_activities[month_name] = count
    
    
    return monthly_activities