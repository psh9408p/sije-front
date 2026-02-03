# 📊 Sije Table - Payment & Consumption 통합 테이블

## ✅ 요구사항 체크리스트

### 1. Sub Total 구현

-   [x] `consumption`을 `salesOrder.id`로 그룹핑
-   [x] 각 그룹 하단에 Sub Total 행 표시
-   [x] 그룹별 `orderAmount` 합계 계산
-   [x] Payment별 부분 합계 계산
-   [x] Shipped Summary 합계 표시

### 2. 검색(Search) 기능

-   [x] Search 토글 버튼 구현
-   [x] Toggle ON 시 테이블 최상단에 검색 행(tr) 추가
-   [x] 각 컬럼별 고유값 집합을 필터 옵션으로 제공
-   [x] 기본값 "All" 설정
-   [x] 다중 컬럼 동시 조건 AND 필터링
-   [x] 필터 조건에 맞는 consumption만 표시

### 3. 데이터 매핑 및 시각화

-   [x] Payment와 Consumption 매핑 표시
-   [x] PaymentBreakdown 정보 통합
-   [x] Payment 선택/해제 토글 기능
-   [x] 배송 완료 여부 시각적 표시 (배경색)
-   [x] Grand Total 행 구현

### 4. Mock Data

-   [x] Mock Data 스키마 유지
-   [x] 다양한 상황을 표현하는 데이터 제공
-   [x] Payment 상태별 구분 (PARTIAL, COMPLETED, NOT_YET)

## 🖼️ 주요 기능 미리보기

### 1. 기본 테이블 뷰

-   Sales Order별 그룹화 및 Sub Total 표시
-   Payment별 배송 정보 시각화 (파란색 배경)
-   Sticky Column (첫 2개 컬럼 고정)
-   Grand Total Row (하단 고정)

### 2. 검색 필터 기능

-   "Search On" 버튼 클릭 시 필터 행 표시
-   컬럼별 고유값 드롭다운 선택
-   다중 컬럼 동시 필터링 (AND 조건)
-   실시간 필터링 결과 반영

### 3. Payment 선택/해제

-   상단 Payment 칩으로 표시/숨김 제어
-   선택된 Payment만 테이블에 표시
-   Grand Total 자동 재계산

---

## 🚀 실행 방법

### 요구사항

-   **Node.js**: v18.0.0 이상 권장
-   **npm**: v9.0.0 이상 (Node.js와 함께 제공)

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (기본 포트: 5173)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview

# 린트 검사
npm run lint
```

### 사용 가능한 스크립트

| 명령어            | 설명                                    |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Vite 개발 서버 시작 (Hot Reload)        |
| `npm run build`   | TypeScript 컴파일 후 프로덕션 빌드 생성 |
| `npm run preview` | 빌드된 결과물을 로컬에서 미리보기       |
| `npm run lint`    | ESLint로 코드 품질 검사                 |

### 기술 스택

-   **React** 19.2.0
-   **TypeScript** 5.9.3
-   **Vite** 7.2.4
-   **Tailwind CSS** 4.1.18

## 📁 폴더 구조

```
src/
├── components/              # 재사용 가능한 UI 컴포넌트
│   ├── ColumnFilter.tsx     # 컬럼별 필터 드롭다운 컴포넌트
│   ├── MoneyCell.tsx        # 금액 표시 셀 컴포넌트
│   ├── PaymentFilterPanel.tsx  # Payment 선택 및 Search 토글 패널
│   ├── TableColumnHeader.tsx   # 테이블 컬럼 헤더
│   ├── TableDataRow.tsx        # 개별 데이터 행
│   ├── TableFilterRow.tsx      # 필터 검색 행
│   ├── TableGrandTotalRow.tsx  # Grand Total 행
│   ├── TableSubTotalRow.tsx    # Sub Total 행
│   ├── TableSuperHeader.tsx    # 상위 그룹 헤더 (Payment 정보)
│   └── index.ts                # 컴포넌트 barrel export
│
├── App.tsx                  # 최상위 애플리케이션 컴포넌트
├── FinalPaymentTable.tsx    # 메인 테이블 컴포넌트 (비즈니스 로직)
├── types.ts                 # TypeScript 타입 정의
├── constants.ts             # 상수 정의
├── utils.ts                 # 유틸리티 함수
├── mockData.tsx             # Mock 데이터
├── main.tsx                 # 애플리케이션 진입점
└── index.css                # 전역 스타일 (Tailwind)
```

### 컴포넌트 계층 구조

```
App
└── FinalPaymentTable (메인 로직 & 상태 관리)
    ├── PaymentFilterPanel (Payment 선택 & Search 토글)
    └── Table
        ├── TableSuperHeader (Payment 정보 헤더)
        ├── TableColumnHeader (컬럼 헤더)
        ├── TableFilterRow (검색 필터, 조건부 렌더링)
        ├── TableDataRow[] (데이터 행들)
        ├── TableSubTotalRow[] (그룹별 소계)
        └── TableGrandTotalRow (전체 합계)
```

---

## 🎯 핵심 요구사항 구현

### 1. Sub Total (그룹별 소계)

**구현 위치:** `src/hooks/useTableData.ts` (line 106-144)

```typescript
// salesOrder.id로 그룹화하고 각 그룹별 합계 계산
const groups: Record<number, GroupedData> = {};
processed.forEach((item) => {
    const gId = item.salesOrder.id;
    if (!groups[gId]) {
        groups[gId] = {
            groupId: gId,
            items: [],
            subTotalOrderAmt: 0,
            paymentSubTotals: {},
            subTotalShippedSummary: 0,
        };
    }
    groups[gId].subTotalOrderAmt += item.orderAmount;
    // ...
});
```

**특징:**

-   `salesOrder.id` 기준으로 consumption 그룹핑
-   각 그룹 하단에 Sub Total 행 렌더링
-   Payment별 부분 합계도 동시 계산

---

### 2. 검색(Search) 기능

**구현 위치:**

-   토글: `src/components/PaymentFilterPanel.tsx` (line 53-78)
-   필터 행: `src/components/TableFilterRow.tsx`
-   필터 로직: `src/hooks/useTableData.ts` (line 90-104)

```typescript
// AND 조건으로 다중 필터 적용
if (hasFilters) {
    processed = processed.filter((item) => {
        return Object.entries(columnFilters).every(([key, value]) => {
            if (!value) return true;
            if (key === "styleNumber") {
                return item.salesOrder.styleNumber === value;
            }
            return String(item[key]) === value;
        });
    });
}
```

**특징:**

-   Search 토글 ON 시 테이블 최상단에 필터 행 추가
-   각 컬럼의 고유값을 옵션으로 제공
-   다중 컬럼 동시 필터링 (AND 조건)
-   "All" 옵션으로 필터 초기화

---

## 🎯 주요 설계 의도와 트레이드오프

### 1. 컴포넌트 분리 전략: 관심사의 명확한 분리

**설계 의도**

테이블의 각 행 타입(데이터 행, Sub Total 행, Grand Total 행, 필터 행)을 독립된 컴포넌트로 분리하여 **단일 책임 원칙(SRP)**을 준수했습니다.

```typescript
// 각 행 타입별 전용 컴포넌트
<TableDataRow />        // 일반 데이터 표시
<TableSubTotalRow />    // 그룹별 소계
<TableGrandTotalRow />  // 전체 합계
<TableFilterRow />      // 검색 필터
```

**트레이드오프**

-   ✅ **장점**: 각 컴포넌트의 책임이 명확하여 유지보수성과 테스트 용이성 향상
-   ✅ **장점**: 코드 가독성 증가 (복잡한 조건문 없이 행 타입별로 코드 분리)
-   ❌ **단점**: Props Drilling 발생 (`activePayments`를 여러 컴포넌트에 전달)
-   ❌ **단점**: 컴포넌트 수 증가로 파일 탐색 복잡도 상승

**결정 근거**: 현재 애플리케이션 규모에서는 Props Drilling의 단점보다 컴포넌트 분리의 장점이 크다고 판단. 향후 규모가 커지면 Context API나 상태관리 라이브러리 도입 고려 가능.

---

### 2. 단일 useMemo 데이터 파이프라인: Merge → Filter → Group

**설계 의도**

데이터 처리 로직(병합, 필터링, 그룹화)을 하나의 `useMemo` 훅에서 순차적으로 처리하는 파이프라인 패턴을 적용했습니다.

```typescript
const { groupedData, grandTotals } = useMemo(() => {
    // 1. Merge: Consumption + PaymentBreakdown
    let processed = mergeConsumptionsWithPayments();

    // 2. Filter: 컬럼 필터 적용
    processed = applyColumnFilters(processed);

    // 3. Group: salesOrder.id로 그룹화 & 집계
    return groupAndAggregate(processed);
}, [activePayments, columnFilters]);
```

**트레이드오프**

-   ✅ **장점**: 데이터 흐름이 명확하고 예측 가능 (Merge → Filter → Group)
-   ✅ **장점**: 단일 메모이제이션으로 불필요한 재계산 최소화
-   ✅ **장점**: 의존성 배열이 명확하여 리렌더링 조건 추적 용이
-   ❌ **단점**: 세 단계를 하나의 함수에서 처리하여 코드 복잡도 증가 (약 90줄)
-   ❌ **단점**: 각 단계별 중간 결과 테스트가 어려움

**결정 근거**: 세 단계가 순차적 의존성을 가지므로 분리하면 오히려 여러 `useMemo` 간 의존성 관리가 복잡해짐. 현재 규모에서는 단일 파이프라인이 더 효율적.

---

### 3. 클라이언트 필터링: 즉각적인 UX vs 성능

**설계 의도**

모든 데이터를 클라이언트에 로드하고 `useMemo`를 활용한 클라이언트 사이드 필터링을 구현했습니다.

```typescript
// 컬럼 필터 변경 시 즉시 리렌더링
const handleFilterChange = (key: string, value: string) => {
    setColumnFilters((prev) => ({ ...prev, [key]: value }));
};
```

**트레이드오프**

-   ✅ **장점**: 사용자가 필터를 변경할 때 즉각적인 반응 (네트워크 지연 없음)
-   ✅ **장점**: 서버 API 구현 불필요 (프로토타입/MVP 단계에 적합)
-   ✅ **장점**: 오프라인에서도 필터링 가능
-   ❌ **단점**: 초기 로드 시 모든 데이터를 다운로드해야 함
-   ❌ **단점**: 데이터가 많아지면 (수천 개 이상) 메모리 및 필터링 성능 저하 가능
-   ❌ **단점**: 페이지네이션 구현 시 서버 필터링 전환 필요

**결정 근거**: 현재는 Mock Data 기반 프로토타입으로 데이터 규모가 작음. 즉각적인 UX가 더 중요하다고 판단. 실제 서비스 전환 시 데이터 규모에 따라 서버 사이드 필터링 + 페이지네이션으로 전환 검토 필요.

**향후 고려사항**:

-   데이터 100개 이하: 현재 클라이언트 필터링 유지
-   데이터 100~1000개: Virtual Scrolling 추가 (react-window)
-   데이터 1000개 이상: 서버 사이드 필터링 + 페이지네이션 전환

---

## 📋 제출 체크리스트

### ✅ 완료 항목

-   [x] 요구사항 모두 구현 (Sub Total, Search 기능)
-   [x] TypeScript 타입 안정성 확보
-   [x] React 최신 버전 사용 (19.2.0)
-   [x] 컴포넌트 분리 및 재사용성 고려
-   [x] 성능 최적화 (memo, useCallback, useMemo)
-   [x] 접근성(a11y) 개선
-   [x] 에러 방어 코드 추가
-   [x] 코드 주석 및 문서화
-   [x] 빌드 에러 없음 확인
-   [x] ESLint 린트 통과
-   [x] README 작성 (실행 방법, 구조 설명, 설계 의도)

### 📦 제출 파일

```
sije-table/
├── README.md                    # 프로젝트 개요 및 사용법
├── package.json                 # 의존성 정보
├── src/                         # 소스 코드
│   ├── components/              # 재사용 가능한 컴포넌트
│   ├── hooks/                   # 커스텀 훅
│   ├── types.ts                 # 타입 정의
│   ├── constants.ts             # 상수 정의
│   ├── utils.ts                 # 유틸리티 함수
│   └── mockData.tsx             # Mock 데이터
└── ...기타 설정 파일
```

---

## 🎨 주요 기능

### Payment 선택/해제

-   화면 상단 토글 버튼으로 Payment 별 표시/숨김 제어
-   선택된 Payment만 테이블 컬럼에 표시

### 다중 컬럼 필터링

-   Search 토글 ON 시 각 컬럼별 드롭다운 필터 표시
-   여러 컬럼에 동시 필터 적용 (AND 조건)
-   필터링 가능한 컬럼:
    -   Style Number
    -   Supplier Item Code
    -   Fabric Name
    -   Color Name
    -   Unit

### 계층적 합계 표시

-   **Data Rows**: 개별 Consumption 정보
-   **Sub Total**: salesOrder.id별 그룹 소계
-   **Grand Total**: 전체 합계

---
