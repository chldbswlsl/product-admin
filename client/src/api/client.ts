import axios from 'axios';
import type { ApiError, FieldError } from '../types/product';

// baseURL '/api' → vite proxy 가 백엔드(localhost:4000)로 넘겨준다
export const api = axios.create({
  baseURL: '/api',
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

export function getErrorMessage(error: unknown): string {
  // axios 에러를 종류별로 구분해 사용자에게 보여줄 메시지를 만든다.
  if (axios.isAxiosError(error)) {
    // (2) 서버가 내려준 message 가 있으면 그걸 우선 사용한다.
    const serverMessage = (error.response?.data as ApiError | undefined)?.message;
    if (serverMessage) return serverMessage;

    // (4) 타임아웃 (api 인스턴스의 timeout 초과)
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      return '요청 시간이 초과되었습니다. 잠시 후 다시 시도해 주세요.';
    }

    // (5) 네트워크 끊김 — 응답 자체가 오지 않은 경우
    if (!error.response) {
      return '서버에 연결할 수 없습니다. 네트워크 상태를 확인해 주세요.';
    }

    // (3) 상태코드별 기본 메시지
    const status = error.response.status;
    if (status === 400) return '입력값을 확인해 주세요.';
    if (status === 401) return '로그인이 필요합니다.';
    if (status === 403) return '접근 권한이 없습니다.';
    if (status === 404) return '요청한 데이터를 찾을 수 없습니다.';
    if (status === 409) return '이미 존재하는 데이터입니다.';
    if (status >= 500) return '서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';

    return `요청을 처리하지 못했습니다. (HTTP ${status})`;
  }

  // (1) axios 에러가 아닌 일반 Error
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
