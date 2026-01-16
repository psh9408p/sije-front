import React from "react";

import { memo } from "react";
import type { Payment, FilterableColumn, ColumnFilters } from "../types";
import { ColumnFilter } from "./ColumnFilter";
import {
    STICKY_COLUMN_WIDTH,
    COLUMN_COUNTS,
    FILTERABLE_COLUMNS,
} from "../constants";

interface TableFilterRowProps {
    activePayments: Payment[];
    columnFilters: ColumnFilters;
    onFilterChange: (key: FilterableColumn, value: string) => void;
    getUniqueValues: (key: FilterableColumn) => string[];
}

/**
 * 테이블 필터 행
 * 각 컬럼에 대한 필터 드롭다운 표시
 */
export const TableFilterRow = memo(
    ({
        activePayments,
        columnFilters,
        onFilterChange,
        getUniqueValues,
    }: TableFilterRowProps) => {
        return (
            <tr className="border-b border-blue-200 bg-blue-50/50">
                {/* Filterable Columns */}
                {FILTERABLE_COLUMNS.map((col, idx) => (
                    <FilterCell
                        key={col.key}
                        options={getUniqueValues(col.key)}
                        value={columnFilters[col.key] || ""}
                        onChange={(v) => onFilterChange(col.key, v)}
                        isSticky={idx < 2}
                        stickyLeft={idx === 1 ? STICKY_COLUMN_WIDTH : 0}
                        columnLabel={col.label}
                    />
                ))}

                {/* Empty Cells for Non-Filterable Columns */}
                <EmptyFilterCell count={COLUMN_COUNTS.NON_FILTERABLE_ORDERED} />

                {/* Payment Section Empty Cells */}
                {activePayments.map((payment) => (
                    <React.Fragment key={payment.id}>
                        <EmptyFilterCell
                            count={COLUMN_COUNTS.PAYMENT_TOTAL}
                            bgClass="bg-indigo-50/20"
                        />
                    </React.Fragment>
                ))}

                {/* Total Section Empty Cells */}
                <th className="p-2 border-r border-slate-300 bg-slate-50"></th>
                <th className="p-2 bg-slate-50"></th>
            </tr>
        );
    }
);

// 필터 셀 (Internal Component)
interface FilterCellProps {
    options: string[];
    value: string;
    onChange: (value: string) => void;
    isSticky?: boolean;
    stickyLeft?: number;
    columnLabel?: string;
}

const FilterCell = ({
    options,
    value,
    onChange,
    isSticky = false,
    stickyLeft = 0,
    columnLabel,
}: FilterCellProps) => {
    const stickyStyle = isSticky
        ? {
              position: "sticky" as const,
              left: `${stickyLeft}px`,
              zIndex: 30,
              minWidth: `${STICKY_COLUMN_WIDTH}px`,
          }
        : undefined;

    const stickyClass = isSticky ? "sticky z-30 bg-blue-50/50" : "";

    return (
        <th
            className={`p-2 border-r border-blue-200 ${stickyClass}`}
            style={stickyStyle}
        >
            <ColumnFilter
                options={options}
                value={value}
                onChange={onChange}
                columnLabel={columnLabel}
            />
        </th>
    );
};

// 빈 필터 셀 (Internal Component)
interface EmptyFilterCellProps {
    count: number;
    bgClass?: string;
}

const EmptyFilterCell = ({ count, bgClass = "" }: EmptyFilterCellProps) => {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <th
                    key={i}
                    className={`p-2 border-r border-blue-200 ${bgClass}`}
                ></th>
            ))}
        </>
    );
};
