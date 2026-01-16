import type { Payment } from "../types";
import { formatDate, getPaymentStatusStyle } from "../utils";
import { COLOR_BAR_HEIGHT } from "../constants";

interface TableSuperHeaderProps {
    activePayments: Payment[];
}

/**
 * 테이블 최상단 헤더 (Super Header)
 * Ordered, Payment, Total 섹션 타이틀 표시
 */
export const TableSuperHeader = ({ activePayments }: TableSuperHeaderProps) => {
    return (
        <tr className="border-b border-blue-200">
            {/* Ordered Section */}
            <th
                colSpan={8}
                className="p-6 bg-blue-50 border-r border-blue-200 sticky left-0 z-30 align-bottom"
            >
                <div className="flex items-center justify-between">
                    <div className="font-bold text-slate-900 text-base">
                        Ordered
                    </div>
                </div>
            </th>

            {/* Payment Sections */}
            {activePayments.map((payment) => (
                <PaymentSuperHeader key={payment.id} payment={payment} />
            ))}

            {/* Total Section */}
            <TotalSuperHeader />
        </tr>
    );
};

// Payment 섹션 헤더 (Internal Component)
interface PaymentSuperHeaderProps {
    payment: Payment;
}

const PaymentSuperHeader = ({ payment }: PaymentSuperHeaderProps) => {
    const statusStyle = getPaymentStatusStyle(payment.paymentStatus);

    return (
        <th
            colSpan={3}
            className="p-0 border-r border-blue-200 bg-indigo-50/40 relative group min-w-[220px]"
        >
            {/* Top Color Bar */}
            <div
                className="absolute top-0 left-0 w-full bg-indigo-400"
                style={{ height: `${COLOR_BAR_HEIGHT}px` }}
            ></div>

            {/* Content */}
            <div className="p-2.5 flex flex-col justify-center h-full gap-1">
                {/* Payment Title & Status */}
                <div className="flex justify-between items-center border-b border-indigo-100 pb-1.5">
                    <span className="text-slate-800 font-extrabold text-sm">
                        PAYMENT #{payment.id}
                    </span>
                    <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${statusStyle}`}
                    >
                        {payment.paymentStatus}
                    </span>
                </div>

                {/* Due Date & Memo */}
                <div className="flex justify-between items-center text-[10px] text-slate-500">
                    <span className="font-medium">
                        Due: {formatDate(payment.paymentDueDate)}
                    </span>
                    <span
                        className="truncate max-w-[80px]"
                        title={payment.memo || ""}
                    >
                        {payment.memo}
                    </span>
                </div>
            </div>
        </th>
    );
};

// Total 섹션 헤더 (Internal Component)
const TotalSuperHeader = () => {
    return (
        <th
            colSpan={2}
            className="p-0 border-r border-slate-300 bg-slate-100 relative min-w-[160px]"
        >
            {/* Top Color Bar */}
            <div
                className="absolute top-0 left-0 w-full bg-slate-500"
                style={{ height: `${COLOR_BAR_HEIGHT}px` }}
            ></div>

            {/* Content */}
            <div className="p-2 h-full flex flex-col items-center justify-center">
                <span className="text-slate-700 font-extrabold text-sm uppercase">
                    Total
                </span>
                <span className="text-[10px] text-slate-500 font-medium">
                    Shipped Summary
                </span>
            </div>
        </th>
    );
};
