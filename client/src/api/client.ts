import axios from 'axios';
import type { ApiError, FieldError } from '../types/product';

// baseURL '/api' → vite proxy 가 백엔드(localhost:4000)로 넘겨준다
export const api = axios.create({
  baseURL: '/api',
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return '알 수 없는 오류가 발생했습니다.';
  // ⚠️ 미완성: 아직 기본 메시지만 반환한다.
  //    원래는 axios 에러를 종류별로 구분해 메시지를 만들어야 한다.
  //    (1) axios.isAxiosError 확인 → (2) 서버가 보낸 message 우선
  //    → (3) 상태코드 → (4) 타임아웃 → (5) 네트워크 끊김 순으로 분기 예정.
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
