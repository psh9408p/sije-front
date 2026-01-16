// Magic Numbers를 명명된 상수로 정의

// Layout Constants
export const STICKY_COLUMN_WIDTH = 110;
export const FIRST_COLUMN_LEFT = 0;
export const SECOND_COLUMN_LEFT = 110;
export const MIN_PRICE_COLUMN_WIDTH = 120;
export const MIN_PAYMENT_SECTION_WIDTH = 220;
export const MIN_TOTAL_SECTION_WIDTH = 160;

// Z-Index Layers
export const Z_INDEX_DATA_CELL = 10;
export const Z_INDEX_TOTAL_ROW = 20;
export const Z_INDEX_HEADER_CELL = 30;
export const Z_INDEX_HEADER_ROW = 40;

// Super Header Color Bar Height
export const COLOR_BAR_HEIGHT = 3;

// Dropdown Max Height
export const FILTER_DROPDOWN_MAX_HEIGHT = 40;

// Column Counts (테이블 구조에서 사용되는 컬럼 수)
export const COLUMN_COUNTS = {
    // Ordered 섹션
    FILTERABLE_ORDERED: 4, // styleNumber, supplierItemCode, fabricName, colorName
    NON_FILTERABLE_ORDERED: 4, // orderQuantity, unit, unitPrice, orderAmount

    // Payment 섹션 (각 Payment당)
    PAYMENT_QTY_PRICE: 2, // shippedQty, shippedUnitPrice
    PAYMENT_TOTAL: 3, // shippedQty, shippedUnitPrice, shippedAmount

    // Total 섹션
    TOTAL_SECTION: 2, // totalShippedQty, totalShippedAmount
} as const;

// Table Styles (재사용 가능한 className 패턴)
export const TABLE_STYLES = {
    // Sticky Columns
    stickyColumnBase:
        "p-3 border-r border-blue-100 bg-white sticky group-hover:bg-blue-50/50",
    firstStickyColumn: `left-0 z-${Z_INDEX_DATA_CELL}`,
    secondStickyColumn: `left-[${SECOND_COLUMN_LEFT}px] z-${Z_INDEX_DATA_CELL}`,

    // Header Backgrounds
    orderedHeaderBg: "bg-blue-50",
    paymentHeaderBg: "bg-indigo-50/40",
    totalHeaderBg: "bg-slate-100",

    // Cell Backgrounds
    whiteCellBg: "bg-white",
    paymentCellBg: "bg-indigo-50/30",
    totalCellBg: "bg-slate-50",

    // Borders
    blueBorder: "border-blue-100",
    thickBlueBorder: "border-blue-200",
    slateBorder: "border-slate-300",

    // Text Styles
    headerText: "font-bold text-slate-800 text-[11px]",
    dataText: "text-slate-600",
    boldDataText: "font-bold text-slate-800",
    paymentText: "text-indigo-700",
    inactiveText: "text-slate-300",

    // Common Patterns
    rightAlign: "text-right",
    leftAlign: "text-left",
    tabularNums: "tabular-nums",
} as const;

// Column Headers
export const ORDERED_COLUMNS = [
    "Style No.",
    "Supplier Item #",
    "Fabric Name",
    "Fabric Color",
    "Order Qty",
    "Unit",
    "U/price",
    "Amount",
] as const;

export const PAYMENT_COLUMNS = ["Qty", "Price", "Amt"] as const;

export const TOTAL_COLUMNS = ["Qty", "Amt"] as const;

// Filterable Columns Configuration (필터 가능한 컬럼 설정)
export const FILTERABLE_COLUMNS = [
    { key: "styleNumber" as const, label: "Style No." },
    { key: "supplierItemCode" as const, label: "Supplier Item #" },
    { key: "fabricName" as const, label: "Fabric Name" },
    { key: "colorName" as const, label: "Color Name" },
] as const;
