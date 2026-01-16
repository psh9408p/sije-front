import React from "react";
import type { Payment } from "../types";
import {
    ORDERED_COLUMNS,
    PAYMENT_COLUMNS,
    TOTAL_COLUMNS,
    MIN_PRICE_COLUMN_WIDTH,
} from "../constants";
import {
    getColumnAlignment,
    getStickyColumnStyle,
    isPriceColumn,
} from "../utils";

interface TableColumnHeaderProps {
    activePayments: Payment[];
}

/**
 * 테이블 컬럼 이름 헤더
 * 각 컬럼의 이름을 표시
 */
export const TableColumnHeader = ({
    activePayments,
}: TableColumnHeaderProps) => {
    return (
        <tr className="border-b border-blue-200 text-slate-800">
            {/* Ordered Columns */}
            {ORDERED_COLUMNS.map((columnName, index) => (
                <OrderedColumnHeader
                    key={columnName}
                    name={columnName}
                    index={index}
                />
            ))}

            {/* Payment Columns */}
            {activePayments.map((payment) => (
                <React.Fragment key={payment.id}>
                    {PAYMENT_COLUMNS.map((columnName) => (
                        <PaymentColumnHeader
                            key={`${payment.id}-${columnName}`}
                            name={columnName}
                        />
                    ))}
                </React.Fragment>
            ))}

            {/* Total Columns */}
            {TOTAL_COLUMNS.map((columnName) => (
                <TotalColumnHeader key={columnName} name={columnName} />
            ))}
        </tr>
    );
};

// Ordered 섹션 컬럼 헤더 (Internal Component)
interface OrderedColumnHeaderProps {
    name: string;
    index: number;
}

const OrderedColumnHeader = ({ name, index }: OrderedColumnHeaderProps) => {
    const alignment = getColumnAlignment(index);
    const stickyStyle = getStickyColumnStyle(index, true);
    const minWidth = isPriceColumn(index)
        ? `${MIN_PRICE_COLUMN_WIDTH}px`
        : undefined;

    return (
        <th
            className={`py-3 px-3 font-bold border-r border-blue-200 text-[11px] sticky z-30 text-${alignment}`}
            style={{
                ...stickyStyle,
                minWidth: minWidth || stickyStyle.minWidth,
                backgroundColor: "#eff6ff", // bg-blue-50
            }}
        >
            {name}
        </th>
    );
};

// Payment 섹션 컬럼 헤더 (Internal Component)
interface PaymentColumnHeaderProps {
    name: string;
}

const PaymentColumnHeader = ({ name }: PaymentColumnHeaderProps) => {
    const isAmountColumn = name === "Amt";
    const fontWeight = isAmountColumn ? "font-extrabold" : "font-bold";
    const textColor = isAmountColumn ? "text-slate-800" : "text-slate-700";
    const minWidth = name !== "Qty" ? `${MIN_PRICE_COLUMN_WIDTH}px` : undefined;

    return (
        <th
            className={`py-3 px-3 border-r border-blue-200 bg-indigo-50/40 text-right ${fontWeight} ${textColor} text-[11px]`}
            style={{ minWidth }}
        >
            {name}
        </th>
    );
};

// Total 섹션 컬럼 헤더 (Internal Component)
interface TotalColumnHeaderProps {
    name: string;
}

const TotalColumnHeader = ({ name }: TotalColumnHeaderProps) => {
    const isLastColumn = name === "Amt";
    const borderClass = isLastColumn ? "" : "border-r border-slate-300";
    const minWidth = isLastColumn ? `${MIN_PRICE_COLUMN_WIDTH}px` : undefined;

    return (
        <th
            className={`py-3 px-3 ${borderClass} bg-slate-100 text-slate-700 text-right font-bold text-[11px]`}
            style={{ minWidth }}
        >
            {name}
        </th>
    );
};
