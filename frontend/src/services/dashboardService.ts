import api from "../api";
import type { EmployeeStats, TiktokStats, ActivityStats, ReportsStats } from "../types";

export const getEmployeeStats = async () => {
    const response = await api.get<EmployeeStats>('/dashboard/employees');
    return response.data;
};

export const getTiktokStats = async () => {
    const response = await api.get<TiktokStats>('/dashboard/tiktok');
    return response.data;
};

export const getActivityStats = async () => {
    const response = await api.get<ActivityStats[]>('/dashboard/recent-activity');
    return response.data;
};

export const getReportsStats = async () => {
    const response = await api.get<ReportsStats>('/dashboard/reports');
    return response.data;
};

export const getPurchasesChart = async () => {
    const res = await api.get<Record<string, number>>('/dashboard/purchases-chart');
    return res.data;
};

export const getActivitiesChart = async () => {
    const res = await api.get<Record<string, number>>('/dashboard/activities-chart');
    return res.data;
};