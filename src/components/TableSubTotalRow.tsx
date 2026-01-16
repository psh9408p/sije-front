import React from "react";
import { memo } from "react";
import type { GroupedData, Payment } from "../types";
import { MoneyCell } from "./MoneyCell";
import {
    SECOND_COLUMN_LEFT,
    MIN_PRICE_COLUMN_WIDTH,
    COLUMN_COUNTS,
} from "../constants";

interface TableSubTotalRowProps {
    group: GroupedData;
    activePayments: Payment[];
}

/**
 * 테이블 소계 행
 * 각 그룹의 소계를 표시
 */
export const TableSubTotalRow = memo(
    ({ group, activePayments }: TableSubTotalRowProps) => {
        return (
            <tr className="bg-white font-bold text-slate-800 border-b border-blue-200">
                {/* Empty Cells for Ordered Section */}
                <EmptyStickyCell left={0} />
                <EmptyStickyCell left={SECOND_COLUMN_LEFT} />
                <EmptyCell count={COLUMN_COUNTS.FILTERABLE_ORDERED} />

                {/* Sub.TTL Label & Order Amount */}
                <td
                    className="p-3 text-right border-r border-blue-100 text-xs uppercase tracking-wide bg-white"
                    style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
                >
                    Sub.TTL
                </td>
                <td
                    className="p-3 border-r border-blue-200 text-slate-900 bg-white"
                    style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
                >
                    <MoneyCell amount={group.subTotalOrderAmt} />
                </td>

                {/* Payment Sub-Totals */}
                {activePayments.map((payment) => (
                    <React.Fragment key={payment.id}>
                        <td
                            colSpan={COLUMN_COUNTS.PAYMENT_QTY_PRICE}
                            className="border-r border-blue-100 bg-white"
                        ></td>
                        <td
                            className="p-3 text-indigo-800 bg-white border-r border-blue-200"
                            style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
                        >
                            <MoneyCell
                                amount={group.paymentSubTotals[payment.id]}
                                symbolClass="text-indigo-300"
                                showZero={true}
                            />
                        </td>
                    </React.Fragment>
                ))}

                {/* Total Section Sub-Total */}
                <td className="bg-slate-100 border-r border-slate-300"></td>
                <td
                    className="p-3 text-slate-900 bg-slate-100 font-extrabold"
                    style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
                >
                    <MoneyCell
                        amount={group.subTotalShippedSummary}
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
}

const EmptyStickyCell = ({ left }: EmptyStickyCellProps) => {
    return (
        <td
            className="sticky z-10 bg-white border-r border-blue-100"
            style={{ left: `${left}px` }}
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
