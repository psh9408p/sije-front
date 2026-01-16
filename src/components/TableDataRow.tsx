import { memo } from "react";
import type { MergedRow, Payment } from "../types";
import { MoneyCell } from "./MoneyCell";
import { formatNumber, getShippedTextColor, getShippedBgColor } from "../utils";
import { SECOND_COLUMN_LEFT, MIN_PRICE_COLUMN_WIDTH } from "../constants";

interface TableDataRowProps {
    item: MergedRow;
    activePayments: Payment[];
}

/**
 * 테이블 데이터 행
 * 개별 아이템의 주문 정보와 Payment 정보를 표시
 */
export const TableDataRow = memo(
    ({ item, activePayments }: TableDataRowProps) => {
    return (
        <tr className="hover:bg-blue-50/50 group transition-colors">
            {/* Ordered Data Section */}
            <OrderedDataCells item={item} />

            {/* Payment Data Section */}
            {activePayments.map((payment) => (
                <PaymentDataCells
                    key={payment.id}
                    data={item.paymentMap[payment.id]}
                />
            ))}

            {/* Total Data Section */}
            <TotalDataCells totalShipped={item.totalShipped} />
        </tr>
    );
    }
);

// Ordered 섹션 데이터 셀들 (Internal Component)
interface OrderedDataCellsProps {
    item: MergedRow;
}

const OrderedDataCells = ({ item }: OrderedDataCellsProps) => {
    const stickyColumnBase =
        "p-3 border-r border-blue-100 bg-white sticky z-10 group-hover:bg-blue-50/50";

    return (
        <>
            {/* Style Number - Sticky */}
            <td
                className={`${stickyColumnBase} left-0 font-semibold text-slate-700 text-left`}
            >
                {item.salesOrder.styleNumber}
            </td>

            {/* Supplier Item Code - Sticky */}
            <td
                className={`${stickyColumnBase} text-slate-600 text-left`}
                style={{ left: `${SECOND_COLUMN_LEFT}px` }}
            >
                {item.supplierItemCode}
            </td>

            {/* Fabric Name */}
            <td className="p-3 border-r border-blue-100 bg-white text-slate-600 text-left">
                {item.fabricName}
            </td>

            {/* Color Name */}
            <td className="p-3 border-r border-blue-100 bg-white text-slate-600 text-left">
                {item.colorName}
            </td>

            {/* Order Quantity */}
            <td className="p-3 border-r border-blue-100 bg-white text-right font-medium tabular-nums text-slate-700">
                {formatNumber(item.orderQuantity)}
            </td>

            {/* Unit */}
            <td className="p-3 border-r border-blue-100 bg-white text-slate-500 text-left">
                {item.unit}
            </td>

            {/* Unit Price */}
            <td
                className="p-3 border-r border-blue-100 bg-white tabular-nums text-slate-600"
                style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
            >
                <MoneyCell amount={item.unitPrice} />
            </td>

            {/* Order Amount */}
            <td
                className="p-3 border-r border-blue-200 bg-white font-bold tabular-nums text-slate-800"
                style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
            >
                <MoneyCell amount={item.orderAmount} />
            </td>
        </>
    );
};

// Payment 섹션 데이터 셀들 (Internal Component)
interface PaymentDataCellsProps {
    data: {
        shippedQty: number;
        shippedUnitPrice: number;
        shippedAmount: number;
        isShipped: boolean;
    };
}

const PaymentDataCells = ({ data }: PaymentDataCellsProps) => {
    const textColor = getShippedTextColor(data.isShipped);
    const cellBg = getShippedBgColor(data.isShipped);

    const symbolClass = data.isShipped ? "text-indigo-300" : "text-slate-100";

    return (
        <>
            {/* Shipped Quantity */}
            <td
                className={`p-3 border-r border-blue-100 text-right tabular-nums font-medium ${textColor} ${cellBg}`}
            >
                {data.isShipped ? formatNumber(data.shippedQty) : "-"}
            </td>

            {/* Shipped Unit Price */}
            <td
                className={`p-3 border-r border-blue-100 tabular-nums font-medium ${textColor} ${cellBg}`}
                style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
            >
                <MoneyCell
                    amount={data.shippedUnitPrice}
                    symbolClass={symbolClass}
                    showZero={data.isShipped}
                />
            </td>

            {/* Shipped Amount */}
            <td
                className={`p-3 border-r border-blue-200 tabular-nums font-semibold ${textColor} ${cellBg}`}
                style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
            >
                <MoneyCell
                    amount={data.shippedAmount}
                    symbolClass={symbolClass}
                    showZero={data.isShipped}
                />
            </td>
        </>
    );
};

// Total 섹션 데이터 셀들 (Internal Component)
interface TotalDataCellsProps {
    totalShipped: {
        qty: number;
        amount: number;
    };
}

const TotalDataCells = ({ totalShipped }: TotalDataCellsProps) => {
    return (
        <>
            {/* Total Shipped Quantity */}
            <td className="p-3 border-r border-slate-300 bg-slate-50 text-right font-bold tabular-nums text-slate-700">
                {formatNumber(totalShipped.qty)}
            </td>

            {/* Total Shipped Amount */}
            <td
                className="p-3 bg-slate-50 font-bold tabular-nums text-slate-700"
                style={{ minWidth: `${MIN_PRICE_COLUMN_WIDTH}px` }}
            >
                <MoneyCell amount={totalShipped.amount} />
            </td>
        </>
    );
};
