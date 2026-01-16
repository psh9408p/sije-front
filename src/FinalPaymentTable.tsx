import React, { useState, useCallback } from "react";
import type { ColumnFilters, FilterableColumn } from "./types";
import { PaymentFilterPanel } from "./components/PaymentFilterPanel";
import { TableSuperHeader } from "./components/TableSuperHeader";
import { TableColumnHeader } from "./components/TableColumnHeader";
import { TableFilterRow } from "./components/TableFilterRow";
import { TableDataRow } from "./components/TableDataRow";
import { TableSubTotalRow } from "./components/TableSubTotalRow";
import { TableGrandTotalRow } from "./components/TableGrandTotalRow";
import { data } from "./mockData";
import { useTableData } from "./hooks/useTableData";

const MOCK_DATA = data;

/**
 * 최종 Payment 테이블 컴포넌트
 * 주문 정보와 Payment 정보를 통합하여 표시
 */
export default function FinalPaymentTable() {
    // 초기값: 모든 Payment를 선택된 상태로 시작
    const [selectedPaymentIds, setSelectedPaymentIds] = useState<number[]>(() =>
        data.payments.map((p) => p.id)
    );
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [columnFilters, setColumnFilters] = useState<ColumnFilters>({});

    // Custom Hook으로 데이터 처리 로직 분리
    const { activePayments, groupedData, grandTotals, getUniqueValues } =
        useTableData({
            mockData: MOCK_DATA,
            selectedPaymentIds,
            columnFilters,
        });

    const togglePayment = useCallback((id: number) => {
        setSelectedPaymentIds((prev) =>
            prev.includes(id)
                ? prev.filter((pid) => pid !== id)
                : [...prev, id].sort()
        );
    }, []);

    const handleFilterChange = useCallback(
        (key: FilterableColumn, value: string) => {
            setColumnFilters((prev) => ({ ...prev, [key]: value }));
        },
        []
    );

    const hasNoData = groupedData.length === 0;

    return (
        <div className="p-8 bg-white min-h-screen text-xs font-sans text-slate-800">
            {/* Control Panel */}
            <PaymentFilterPanel
                payments={data.payments}
                selectedPaymentIds={selectedPaymentIds}
                onTogglePayment={togglePayment}
                isSearchOpen={isSearchOpen}
                onToggleSearch={() => setIsSearchOpen(!isSearchOpen)}
            />

            {/* Table Container */}
            <div className="border border-blue-200 bg-white shadow-sm rounded-md overflow-auto max-h-[75vh] relative scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent">
                <table
                    className="w-full text-left border-collapse min-w-max"
                    aria-label="결제 및 소비 통합 테이블"
                >
                    <caption className="sr-only">
                        주문별 Payment 정보와 소비 내역을 표시하는 테이블. Sales
                        Order ID별로 그룹화되어 Sub Total과 Grand Total을
                        포함합니다.
                    </caption>
                    <thead className="sticky top-0 z-40 shadow-sm">
                        {/* Super Headers */}
                        <TableSuperHeader activePayments={activePayments} />

                        {/* Column Headers */}
                        <TableColumnHeader activePayments={activePayments} />

                        {/* Filter Row (Conditional) */}
                        {isSearchOpen && (
                            <TableFilterRow
                                activePayments={activePayments}
                                columnFilters={columnFilters}
                                onFilterChange={handleFilterChange}
                                getUniqueValues={getUniqueValues}
                            />
                        )}
                    </thead>

                    <tbody className="divide-y divide-blue-100">
                        {/* No Data Message */}
                        {hasNoData && (
                            <tr>
                                <td
                                    colSpan={20}
                                    className="p-10 text-center text-slate-400 italic"
                                >
                                    No data matches the selected filters.
                                </td>
                            </tr>
                        )}

                        {/* Data Rows with Sub-Totals */}
                        {groupedData.map((group) => (
                            <React.Fragment key={group.groupId}>
                                {/* Data Rows */}
                                {group.items.map((item) => (
                                    <TableDataRow
                                        key={item.id}
                                        item={item}
                                        activePayments={activePayments}
                                    />
                                ))}

                                {/* Sub-Total Row */}
                                <TableSubTotalRow
                                    group={group}
                                    activePayments={activePayments}
                                />
                            </React.Fragment>
                        ))}

                        {/* Grand Total Row */}
                        <TableGrandTotalRow
                            grandTotals={grandTotals}
                            activePayments={activePayments}
                        />
                    </tbody>
                </table>
            </div>
        </div>
    );
}
