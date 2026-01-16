import { useState, useEffect, useRef } from "react";
import { FILTER_DROPDOWN_MAX_HEIGHT } from "../constants";

interface ColumnFilterProps {
    options: string[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    columnLabel?: string;
}

/**
 * 컬럼 필터 드롭다운
 * 검색 기능이 포함된 선택 박스 스타일
 */
export const ColumnFilter = ({
    options,
    value,
    onChange,
    placeholder = "Select",
    columnLabel,
}: ColumnFilterProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const wrapperRef = useRef<HTMLDivElement>(null);

    // 드롭다운 외부 클릭 시 닫기
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const isClickedOutside =
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target as Node);

            if (isClickedOutside) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const filteredOptions = options.filter((opt) =>
        opt.toLowerCase().includes(search.toLowerCase())
    );

    const hasValue = !!value;
    const triggerTextStyle = hasValue
        ? "text-slate-800 font-medium"
        : "text-slate-400";

    return (
        <div className="relative w-full" ref={wrapperRef}>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full text-left bg-white border border-slate-300 rounded px-2 py-1.5 text-[11px] flex justify-between items-center hover:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors ${triggerTextStyle}`}
                aria-label={
                    columnLabel
                        ? `${columnLabel} 필터${value ? `: 현재 ${value} 선택됨` : ""}`
                        : "필터 선택"
                }
                aria-expanded={isOpen}
                aria-haspopup="listbox"
            >
                <span className="truncate">{value || placeholder}</span>
                <svg
                    className="w-3 h-3 text-slate-400 ml-1 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </button>

            {/* Dropdown Content */}
            {isOpen && (
                <div className="absolute top-full left-0 mt-1 w-full min-w-[140px] bg-white border border-slate-200 rounded-md shadow-lg z-50 overflow-hidden flex flex-col">
                    {/* Search Input */}
                    <div className="p-1.5 border-b border-slate-100 bg-slate-50">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full px-2 py-1 text-[10px] border border-slate-200 rounded focus:outline-none focus:border-blue-400"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            autoFocus
                            aria-label="필터 옵션 검색"
                        />
                    </div>

                    {/* Options List */}
                    <ul
                        className="overflow-y-auto"
                        style={{ maxHeight: `${FILTER_DROPDOWN_MAX_HEIGHT}rem` }}
                        role="listbox"
                        aria-label={columnLabel ? `${columnLabel} 옵션` : "필터 옵션"}
                    >
                        {/* "All" Option */}
                        <FilterOption
                            label="All"
                            isSelected={!value}
                            onClick={() => {
                                onChange("");
                                setIsOpen(false);
                            }}
                        />

                        {/* Filtered Options */}
                        {filteredOptions.map((opt) => (
                            <FilterOption
                                key={opt}
                                label={opt}
                                isSelected={value === opt}
                                onClick={() => {
                                    onChange(opt);
                                    setIsOpen(false);
                                }}
                            />
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

// 필터 옵션 아이템 (Internal Component)
interface FilterOptionProps {
    label: string;
    isSelected: boolean;
    onClick: () => void;
}

const FilterOption = ({ label, isSelected, onClick }: FilterOptionProps) => {
    const optionStyle = isSelected
        ? "bg-blue-50 text-blue-700 font-bold"
        : "text-slate-600";

    return (
        <li
            className={`px-3 py-1.5 text-[11px] cursor-pointer hover:bg-blue-50 ${optionStyle}`}
            onClick={onClick}
            role="option"
            aria-selected={isSelected}
        >
            {label}
        </li>
    );
};
