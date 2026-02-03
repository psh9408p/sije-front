# Sije Table

Payment와 Consumption 데이터를 한 테이블에서 보고 필터링할 수 있는 개인 프로젝트입니다.

## 실행 방법

```bash
npm install
npm run dev
```

- 개발 서버: `http://localhost:5173`
- 빌드: `npm run build`
- 미리보기: `npm run preview`
- 린트: `npm run lint`

## 기술 스택

- React 19, TypeScript, Vite, Tailwind CSS

## 주요 기능

- **Payment / Consumption 통합 테이블**: Sales Order별 그룹화, Sub Total, Grand Total
- **Payment 필터**: 상단 칩으로 표시할 Payment 선택/해제
- **검색(Search)**: 토글 ON 시 컬럼별 드롭다운 필터, 다중 컬럼 AND 조건 필터링
- **Sticky 컬럼**: 앞쪽 2개 컬럼 고정, Grand Total 행 하단 고정

## 폴더 구조

```
src/
├── components/     # 테이블/필터 관련 UI 컴포넌트
├── hooks/          # useTableData (데이터 병합·필터·그룹핑)
├── FinalPaymentTable.tsx   # 메인 테이블
├── types.ts, constants.ts, utils.ts
└── mockData.tsx    # 목 데이터
```

## 참고

- 데이터는 Mock 기반이며, 클라이언트에서 필터/집계 처리합니다.

