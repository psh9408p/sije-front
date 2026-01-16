// 타입 정의
export interface Consumption {
    id: number;
    unitPrice: number;
    orderQuantity: number;
    orderAmount: number;
    fabricName: string;
    colorName: string;
    supplierItemCode: string;
    unit: string;
    salesOrder: { id: number; styleNumber: string };
}

export interface Payment {
    id: number;
    paymentStatus: string;
    paymentDueDate: string;
    memo: string | null;
}

export interface PaymentBreakdown {
    id: string;
    paymentId: number;
    itemId: number;
    shippedQuantity: number;
    unitPrice: number;
    amount: number;
}

export interface MergedRow extends Consumption {
    paymentMap: Record<
        number,
        {
            shippedQty: number;
            shippedUnitPrice: number;
            shippedAmount: number;
            isShipped: boolean;
        }
    >;
    totalShipped: {
        qty: number;
        amount: number;
    };
}

export interface GroupedData {
    groupId: number;
    items: MergedRow[];
    subTotalOrderAmt: number;
    paymentSubTotals: Record<number, number>;
    subTotalShippedSummary: number;
}

export interface MockData {
    payments: Payment[];
    consumptions: Consumption[];
    paymentBreakdowns: PaymentBreakdown[];
}

// 필터링 가능한 컬럼 타입 정의
export type FilterableColumn =
    | "styleNumber"
    | "supplierItemCode"
    | "fabricName"
    | "colorName"
    | "unit";

// 컬럼 필터 상태 타입
export type ColumnFilters = Partial<Record<FilterableColumn, string>>;