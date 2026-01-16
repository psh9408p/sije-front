// 유틸리티 함수들

/**
 * 날짜 형식을 "MM.DD"로 변환
 */
export const formatDate = (dateString: string): string => {
    return dateString.split("-").slice(1).join(".");
};

/**
 * 숫자를 로케일 형식으로 포맷
 */
export const formatNumber = (
    value: number,
    minFractionDigits: number = 0
): string => {
    return value.toLocaleString(undefined, {
        minimumFractionDigits: minFractionDigits,
        maximumFractionDigits: 2,
    });
};

/**
 * 안전한 숫자 포맷 (null/undefined/NaN 방어)
 */
export const safeFormatNumber = (
    value: number | null | undefined,
    minFractionDigits: number = 0
): string => {
    if (value == null || !Number.isFinite(value)) {
        return "0";
    }
    return formatNumber(value, minFractionDigits);
};

/**
 * Payment status에 따른 스타일 클래스 반환
 */
export const getPaymentStatusStyle = (status: string): string => {
    const isNotYet = status === "NOT_YET";
    return isNotYet
        ? "bg-amber-100 text-amber-800"
        : "bg-emerald-100 text-emerald-800";
};

/**
 * Shipped 여부에 따른 텍스트 색상 반환
 */
export const getShippedTextColor = (isShipped: boolean): string => {
    return isShipped ? "text-indigo-700" : "text-slate-300";
};

/**
 * Shipped 여부에 따른 배경 색상 반환
 */
export const getShippedBgColor = (isShipped: boolean): string => {
    return isShipped ? "bg-indigo-50/30" : "bg-white";
};

/**
 * Sticky column 스타일 생성
 */
export const getStickyColumnStyle = (
    columnIndex: number,
    isHeader: boolean = false
): {
    left?: string;
    position: "sticky" | "static";
    zIndex?: number;
    minWidth?: string;
} => {
    if (columnIndex >= 2) {
        return { position: "static" };
    }

    const leftPosition = columnIndex * 110;
    return {
        left: `${leftPosition}px`,
        position: "sticky",
        zIndex: isHeader ? 30 : 10,
        minWidth: "110px",
    };
};

/**
 * 컬럼 인덱스에 따른 정렬 반환
 */
export const getColumnAlignment = (columnIndex: number): "left" | "right" => {
    // 처음 4개 컬럼은 왼쪽 정렬, 나머지는 오른쪽 정렬
    return columnIndex >= 4 ? "right" : "left";
};

/**
 * Price/Amount 컬럼인지 확인
 */
export const isPriceColumn = (columnIndex: number): boolean => {
    return columnIndex >= 6;
};
