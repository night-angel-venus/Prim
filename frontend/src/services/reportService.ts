import api from "../api";
import type { Report } from "../types";

export const getReports = async (reportedBy?: string, problem?: string, solution?: string, date?: string, page: number = 1, limit:number = 5) => {
    const params = new URLSearchParams();
    if (reportedBy) params.append('reported_by', reportedBy);
    if (problem) params.append('problem', problem);
    if (solution) params.append('solution', solution);
    if (date) params.append('date', date)

    params.append('page', page.toString());
    params.append('limit', limit.toString());

    
    const url = `/reports/logs?${params.toString()}`;
    const response = await api.get<Report[]>(url);
    return response.data;
};

export const createReport = async (data: any) => {
    return await api.post('/reports/logs', data);
};

export const updateReport = async (id: number, data: any) => {
    return await api.put(`/reports/logs/${id}`, data);
};