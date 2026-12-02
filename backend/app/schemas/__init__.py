from app.schemas.user import UserCreate, UserResponse, Token
from app.schemas.employee import EmployeeCreate, EmployeeResponse, EmployeeUpdate
from app.schemas.fedex import FedexCreate, FedexResponse, FedexUpdate
from app.schemas.tiktok import TiktokCreate, TiktokResponse, TiktokUpdate
from app.schemas.purchases import PurchaseCreate, PurchaseResponse, PurchaseUpdate
from app.schemas.phrasebank import PhraseCreate, PhraseResponse, PhraseUpdate
from app.schemas.contacts import ContactCreate, ContactResponse, ContactUpdate
from app.schemas.accounts import AccountsCreate, AccountsResponse, AccountsUpdate
from app.schemas.reports import ReportCreate, ReportResponse, ReportUpdate
from app.schemas.deadlines import DeadlineCreate, DeadlineResponse, DeadlineComplete, DeadlineUpdate
from app.schemas.dashboard import DashboardEmployees, DashboardActivityLog, DashboardReports, DashboardTiktok