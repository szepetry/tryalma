import { ReactNode } from "react";

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg">
      <table className="min-w-full w-full divide-y divide-gray-200">
        {children}
      </table>
    </div>
  );
}

export function TableHead({ children }: { children: ReactNode }) {
  return (
    <thead>
      <tr>{children}</tr>
    </thead>
  );
}

export function TableHeaderCell({
  children,
  sortable = false,
  sorted,
  onSort,
  isActive,
}: {
  children: ReactNode;
  sortable?: boolean;
  sorted?: "asc" | "desc";
  onSort?: () => void;
  isActive?: boolean;
}) {
  return (
    <th
      scope="col"
      className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-400"
    >
      <button
        onClick={onSort}
        className={`flex items-center gap-1 ${
          sortable ? "cursor-pointer hover:text-black" : ""
        }`}
      >
        {children}
        {sortable && (
          <span className="text-gray-400">
            {isActive ? (sorted === "asc" ? "↑" : "↓") : "↕"}
          </span>
        )}
      </button>
    </th>
  );
}

export function TableRow({ children }: { children: ReactNode }) {
  return (
    <tr className="border-t border-b border-gray-200 hover:bg-gray-50 even:bg-gray-50/50">
      {children}
    </tr>
  );
}

export function TableCell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <td
      className={`whitespace-nowrap px-6 py-4 text-sm text-gray-700 ${className}`}
    >
      {children}
    </td>
  );
}
