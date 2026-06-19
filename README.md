# front_study — 상품 관리 프로젝트

React + Vite + TypeScript 프론트엔드와 Node.js + Express + TypeScript 백엔드로 만든 상품 관리(쇼핑몰형) 학습 프로젝트.

## 구조

```
front_study/
├── client/   # 프론트엔드 (React + Vite + TypeScript)
└── server/   # 백엔드 API (Express + TypeScript)
```

## 실행 방법

### 백엔드 (server)
```bash
cd server
npm install
npm run dev        # http://localhost:4000
```

### 프론트엔드 (client)
```bash
cd client
npm install
npm run dev        # http://localhost:5173
```

프론트의 `/api` 요청은 Vite 프록시를 통해 백엔드(`localhost:4000`)로 전달됩니다.

## API 통신 계층 (client/src/api)

- `client.ts` — axios 인스턴스(공통 설정) + 에러 처리 헬퍼
- `products.ts` — 상품 CRUD (목록/단건/생성/수정/삭제)
- `meta.ts` — 카테고리·상태 목록 조회
