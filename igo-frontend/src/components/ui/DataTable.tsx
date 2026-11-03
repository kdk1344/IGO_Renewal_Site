import { ReactNode } from "react";

export interface Column<T> {
  header: ReactNode;
  width?: string; // 예: "w-24"
  align?: "left" | "center";
  truncate?: boolean;
  hideOnMobile?: boolean;
  render: (row: T) => ReactNode;
}

// 관리자 목록 테이블 공용 컴포넌트. 컬럼 정의만 넘기면 모든 모듈이 동일한 스타일을 공유한다.
export default function DataTable<T extends { id: number, importantYn?: string }>({
  columns,
  rows,
  loading,
  emptyText,
  selectable,
  selected,
  onToggleAll,
  onToggleOne,
}: {
  columns: Column<T>[];
  rows: T[];
  loading: boolean;
  emptyText: string;
  selectable?: boolean;
  selected?: number[];
  onToggleAll?: (checked: boolean) => void;
  onToggleOne?: (id: number, checked: boolean) => void;
}) {
  const colCount = columns.length + (selectable ? 1 : 0);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-xs text-left text-slate-600">
          <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
            <tr>
              {selectable && (
                <th className="p-3 text-center w-10">
                  <input
                    type="checkbox"
                    className="rounded"
                    checked={rows.length > 0 && selected?.length === rows.length}
                    onChange={(e) => onToggleAll?.(e.target.checked)}
                  />
                </th>
              )}
              {columns.map((col, i) => (
                <th key={i} className={`p-3 ${col.width ?? ""} ${col.align === "center" ? "text-center" : ""} ${col.hideOnMobile ? "hidden sm:table-cell" : ""}`}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && (
              <tr>
                <td colSpan={colCount} className="p-6 text-center text-slate-400">
                  불러오는 중...
                </td>
              </tr>
            )}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={colCount} className="p-6 text-center text-slate-400">
                  {emptyText}
                </td>
              </tr>
            )}
            {!loading &&
              rows.map((row) => (
                <tr key={row.id} className={`${row.importantYn === "Y" ? "bg-blue-50/60 hover:bg-blue-100/60 font-medium" : "hover:bg-slate-50"
                  }`}>
                {/* className="hover:bg-slate-50"> */}
                  {selectable && (
                    <td className="p-3 text-center">
                      <input
                        type="checkbox"
                        className="rounded"
                        checked={selected?.includes(row.id)}
                        onChange={(e) => onToggleOne?.(row.id, e.target.checked)}
                      />
                    </td>
                  )}
                  {columns.map((col, i) => (
                    <td key={i} className={`p-3 ${col.align === "center" ? "text-center" : ""} ${col.truncate ? "truncate max-w-0" : ""} ${col.hideOnMobile ? "hidden sm:table-cell" : ""}`}>
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
