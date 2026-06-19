import { api } from './client';
import type { Category, StatusOption } from '../types/product';

export async function fetchCategories(): Promise<Category[]> {
  const res = await api.get<Category[]>('/categories');
  return res.data;
}

export async function fetchStatuses(): Promise<StatusOption[]> {
  const res = await api.get<StatusOption[]>('/statuses');
  return res.data;
}
