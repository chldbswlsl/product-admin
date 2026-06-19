import axios from 'axios';
import type { ApiError, FieldError } from '../types/product';

// baseURL '/api' → vite proxy 가 백엔드(localhost:4000)로 넘겨준다
export const api = axios.create({
  baseURL: '/api',
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

// TODO(미완성): axios 에러 종류별 분기(서버메시지 / 상태코드 / 타임아웃 / 네트워크 끊김) 구현 필요
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return '알 수 없는 오류가 발생했습니다.';
}

export function getFieldErrors(error: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (axios.isAxiosError(error)) {
    const body = error.response?.data as ApiError | undefined;
    const list: FieldError[] = body?.errors ?? [];
    for (const e of list) {
      if (!result[e.field]) result[e.field] = e.message;
    }
  }
  return result;
}
