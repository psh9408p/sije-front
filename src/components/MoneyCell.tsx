import { safeFormatNumber } from "../utils";

interface MoneyCellProps {
    amount: number | null | undefined;
    symbol?: string;
    symbolClass?: string;
    textClass?: string;
    showZero?: boolean;
}

/**
 * 회계 스타일의 금액 표시 셀
 * 금액을 $ 기호와 함께 오른쪽 정렬로 표시
 */
export const MoneyCell = ({
    amount,
    symbol = "$",
    symbolClass = "text-slate-400",
    textClass = "",
    showZero = false,
}: MoneyCellProps) => {
    // 에러 처리: 잘못된 값 감지
    if (amount != null && !Number.isFinite(amount)) {
        return (
            <div className="flex justify-between items-center w-full">
                <span className="text-red-500 text-xs italic">Error</span>
            </div>
        );
    }

    const safeAmount = amount ?? 0;
    const displayValue =
        !showZero && safeAmount === 0 ? "-" : safeFormatNumber(amount, 2);

    return (
        <div className="flex justify-between items-center w-full">
            <span className={`${symbolClass} select-none mr-2`}>{symbol}</span>
            <span className={`truncate ${textClass}`}>{displayValue}</span>
        </div>
    );
};
