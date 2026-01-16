import React from "react";

import { memo } from "react";
import type { Payment } from "../types";
import { MoneyCell } from "./MoneyCell";
import {
    SECOND_COLUMN_LEFT,
    MIN_PRICE_COLUMN_WIDTH,
    COLUMN_COUNTS,
} from "../constants";

interface TableGrandTotalRowProps {
    grandTotals: {
        totalOrder: number;
        totalPayments: Record<number, number>;
        totalShippedSummary: number;
    };
    activePayments: Payment[];
}

/**
 * 테이블 총계 행
 * 전체 총계를 표시 (Sticky bottom)
 */
export const TableGrandTotalRow = memo(
    ({ grandTotals, activePayments }: TableGrandTotalRowProps) => {
        return (
            <tr className="bg-white text-slate-900 font-extrabold sticky bottom-0 z-20 shadow-[0_-1px_3px_rgba(0,0,0,0.1)] text-xs border-t-2 border-blue-200">
                {/* Empty Cells for Ordered Section */}
                <EmptyStickyCell left={0} zIndex={20} />
                <EmptyStickyCell left={SECOND_COLUMN_LEFT} zIndex={20} />
                <EmptyCell count={COLUMN_COUNTS.FILTERABLE_ORDERED} />

                {/* G.TTL Label & Total Order Amount */}
                <td
                    className="p-4 text-right border-r border-blue-100 uppercase tracking-wide bg-white"
                    style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
                >
                    G.TTL
                </td>
                <td
                    className="p-4 border-r border-blue-200 bg-white"
                    style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
                >
                    <MoneyCell amount={grandTotals.totalOrder} />
                </td>

                {/* Payment Grand Totals */}
                {activePayments.map((payment) => (
                    <React.Fragment key={payment.id}>
                        <td
                            colSpan={COLUMN_COUNTS.PAYMENT_QTY_PRICE}
                            className="border-r border-blue-100 bg-white"
                        ></td>
                        <td
                            className="p-4 text-indigo-900 border-r border-blue-200 bg-white"
                            style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
                        >
                            <MoneyCell
                                amount={
                                    grandTotals.totalPayments[payment.id] || 0
                                }
                                symbolClass="text-indigo-300"
                                showZero={true}
                            />
                        </td>
                    </React.Fragment>
                ))}

                {/* Total Section Grand Total */}
                <td className="bg-slate-100 border-r border-slate-300"></td>
                <td
                    className="p-4 text-black bg-slate-100 font-black"
                    style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
                >
                    <MoneyCell
                        amount={grandTotals.totalShippedSummary}
                        symbolClass="text-slate-500"
                        showZero={true}
                    />
                </td>
            </tr>
        );
    }
);

// 빈 Sticky 셀 (Internal Component)
interface EmptyStickyCellProps {
    left: number;
    zIndex: number;
}

const EmptyStickyCell = ({ left, zIndex }: EmptyStickyCellProps) => {
    return (
        <td
            className={`sticky bg-white border-r border-blue-100`}
            style={{ left: `${left}px`, zIndex }}
        ></td>
    );
};

// 빈 셀 (Internal Component)
interface EmptyCellProps {
    count: number;
}

const EmptyCell = ({ count }: EmptyCellProps) => {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <td key={i} className="border-r border-blue-100 bg-white"></td>
            ))}
        </>
    );
};
