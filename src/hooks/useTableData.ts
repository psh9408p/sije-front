import { useMemo } from "react";
import type {
    MockData,
    MergedRow,
    GroupedData,
    ColumnFilters,
    Consumption,
    FilterableColumn,
} from "../types";

interface UseTableDataParams {
    mockData: MockData;
    selectedPaymentIds: number[];
    columnFilters: ColumnFilters;
}

interface UseTableDataReturn {
    activePayments: MockData["payments"];
    groupedData: GroupedData[];
    grandTotals: {
        totalOrder: number;
        totalPayments: Record<number, number>;
        totalShippedSummary: number;
    };
    getUniqueValues: (key: FilterableColumn) => string[];
}

/**
 * 테이블 데이터 처리 커스텀 훅
 * - Payment 필터링
 * - Consumption과 PaymentBreakdown 병합
 * - 컬럼 필터 적용
 * - Sales Order별 그룹화 및 집계
 */
export const useTableData = ({
    mockData,
    selectedPaymentIds,
    columnFilters,
}: UseTableDataParams): UseTableDataReturn => {
    // 활성 Payment 목록
    // NOTE: 간단한 filter 연산 (5-10개)이므로 useMemo 제거
    // useMemo의 비교 비용이 filter 비용보다 클 수 있음
    const activePayments = mockData.payments.filter((p) =>
        selectedPaymentIds.includes(p.id)
    );

    // 필터 옵션을 위한 고유 값 가져오기
    const getUniqueValues = (key: FilterableColumn) => {
        const values = new Set<string>();
        mockData.consumptions.forEach((item) => {
            if (key === "styleNumber") {
                values.add(item.salesOrder.styleNumber);
            } else {
                const consumptionKey = key as keyof Consumption;
                values.add(String(item[consumptionKey]));
            }
        });
        return Array.from(values).sort();
    };

    // 데이터 병합, 필터링, 그룹화 및 집계
    // 핵심 데이터 처리 파이프라인: Merge → Filter → Group
    // NOTE: 복잡한 중첩 루프와 집계 연산이므로 useMemo 유지
    // 하지만 실제 데이터가 많아지면 (1000개+) 재평가 필요
    const { groupedData, grandTotals } = useMemo(() => {
        // ===== 단계 1: Merge =====
        // Consumption과 PaymentBreakdown을 병합하여 각 주문에 대한 Payment 정보 통합
        let processed = mockData.consumptions.map((item) => {
            const paymentMap: MergedRow["paymentMap"] = {};
            let rowTotalQty = 0;
            let rowTotalAmt = 0;

            activePayments.forEach((p) => {
                const breakdown = mockData.paymentBreakdowns.find(
                    (b) => b.itemId === item.id && b.paymentId === p.id
                );
                const qty = breakdown ? breakdown.shippedQuantity : 0;
                const amt = breakdown ? breakdown.amount : 0;
                paymentMap[p.id] = {
                    shippedQty: qty,
                    shippedUnitPrice: breakdown ? breakdown.unitPrice : 0,
                    shippedAmount: amt,
                    isShipped: !!breakdown,
                };
                rowTotalQty += qty;
                rowTotalAmt += amt;
            });

            return {
                ...item,
                paymentMap,
                totalShipped: { qty: rowTotalQty, amount: rowTotalAmt },
            };
        });

        // ===== 단계 2: Filter =====
        // 사용자가 선택한 컬럼 필터 조건을 AND 연산으로 적용
        const hasFilters = Object.keys(columnFilters).length > 0;
        if (hasFilters) {
            processed = processed.filter((item) => {
                return Object.entries(columnFilters).every(([key, value]) => {
                    if (!value) return true;
                    if (key === "styleNumber") {
                        return item.salesOrder.styleNumber === value;
                    }
                    const consumptionKey = key as keyof Consumption;
                    return String(item[consumptionKey]) === value;
                });
            });
        }

        // ===== 단계 3: Group & Aggregate =====
        // salesOrder.id를 기준으로 그룹화하고, 각 그룹별/전체 합계 계산
        const groups: Record<number, GroupedData> = {};
        const totalOrder = { val: 0 }; // 전체 주문 금액 합계
        const totalPayments: Record<number, number> = {}; // Payment별 합계
        let totalShippedSummary = 0; // 전체 배송 금액 합계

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
                activePayments.forEach(
                    (p) => (groups[gId].paymentSubTotals[p.id] = 0)
                );
            }

            groups[gId].items.push(item);
            groups[gId].subTotalOrderAmt += item.orderAmount;
            groups[gId].subTotalShippedSummary += item.totalShipped.amount;
            totalOrder.val += item.orderAmount;
            totalShippedSummary += item.totalShipped.amount;

            activePayments.forEach((p) => {
                groups[gId].paymentSubTotals[p.id] +=
                    item.paymentMap[p.id].shippedAmount;
                totalPayments[p.id] =
                    (totalPayments[p.id] || 0) +
                    item.paymentMap[p.id].shippedAmount;
            });
        });

        return {
            groupedData: Object.values(groups),
            grandTotals: {
                totalOrder: totalOrder.val,
                totalPayments,
                totalShippedSummary,
            },
        };
    }, [mockData, activePayments, columnFilters]);

    return {
        activePayments,
        groupedData,
        grandTotals,
        getUniqueValues,
    };
};
