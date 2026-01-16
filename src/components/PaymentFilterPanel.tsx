import { memo } from "react";
import type { Payment } from "../types";

interface PaymentFilterPanelProps {
    payments: Payment[];
    selectedPaymentIds: number[];
    onTogglePayment: (id: number) => void;
    isSearchOpen: boolean;
    onToggleSearch: () => void;
}

/**
 * 상단 컨트롤 패널
 * 검색 토글과 Payment 필터를 포함
 */
export const PaymentFilterPanel = memo(
    ({
        payments,
        selectedPaymentIds,
        onTogglePayment,
        isSearchOpen,
        onToggleSearch,
    }: PaymentFilterPanelProps) => {
        return (
            <div className="mb-6 border-b border-blue-200 pb-4 flex flex-col gap-4">
                {/* Search Toggle Section */}
                <SearchToggle isOpen={isSearchOpen} onToggle={onToggleSearch} />

                {/* Payment Filter Section */}
                <div>
                    <h3 className="font-bold text-slate-800 text-sm mb-3">
                        Visible Payments
                    </h3>
                    <div className="flex flex-wrap gap-3">
                        {payments.map((payment) => (
                            <PaymentChip
                                key={payment.id}
                                payment={payment}
                                isSelected={selectedPaymentIds.includes(
                                    payment.id
                                )}
                                onToggle={() => onTogglePayment(payment.id)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        );
    }
);

// 검색 토글 스위치 (Internal Component)
interface SearchToggleProps {
    isOpen: boolean;
    onToggle: () => void;
}

export const SearchToggle = ({ isOpen, onToggle }: SearchToggleProps) => {
    const labelStyle = isOpen ? "text-blue-600" : "text-slate-500";

    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3  bg-blue-500">
                <button
                    onClick={onToggle}
                    className={`text-sm font-bold ${labelStyle} `}
                    aria-label={`검색 필터 ${isOpen ? "숨기기" : "표시하기"}`}
                    aria-pressed={isOpen}
                >
                    {isOpen ? "Filter Off" : "Filter On"}
                </button>
            </div>
        </div>
    );
};

// Payment 선택 칩 (Internal Component)
interface PaymentChipProps {
    payment: Payment;
    isSelected: boolean;
    onToggle: () => void;
}

const PaymentChip = ({ payment, isSelected, onToggle }: PaymentChipProps) => {
    const chipStyle = isSelected
        ? "bg-slate-800 border-slate-800 text-white shadow-sm"
        : "bg-white border-slate-300 text-slate-600 hover:bg-slate-50";

    return (
        <label
            className={`flex items-center gap-2 cursor-pointer px-3 py-1.5 rounded-full border transition-all ${chipStyle}`}
        >
            <input
                type="checkbox"
                checked={isSelected}
                onChange={onToggle}
                className="hidden"
                aria-label={`Payment ${payment.id} (${payment.paymentStatus}) ${
                    isSelected ? "숨기기" : "표시하기"
                }`}
            />
            <span className="font-semibold">#{payment.id}</span>
            <span className="text-[10px] opacity-80 border-l border-white/20 pl-2 ml-1">
                {payment.paymentStatus}
            </span>
        </label>
    );
};
