import axios from 'axios';
import type { WorkEntry } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const fetchWorkEntries = async (params?: { from?: string; to?: string; sort?: 'latest' | 'oldest' }) => {
  const response = await api.get<WorkEntry[]>('/work-entries', { params });
  return response.data;
};

export const createWorkEntry = async (entry: WorkEntry) => {
  const response = await api.post<WorkEntry>('/work-entries', entry);
  return response.data;
};

export const updateWorkEntry = async (id: string, entry: Partial<WorkEntry>) => {
  const response = await api.put<WorkEntry>(`/work-entries/${id}`, entry);
  return response.data;
};

export const fetchWorkTypes = async () => {
  const response = await api.get<string[]>('/work-types');
  return response.data;
};

export const deleteWorkEntry = async (id: string) => {
  await api.delete(`/work-entries/${id}`);
};
