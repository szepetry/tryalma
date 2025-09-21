import Chevron from "./icons/Chevron";

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}) {
  return (
    <div className="flex justify-end gap-2 p-4 text-sm">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="px-3 py-1 disabled:opacity-50 flex items-center justify-center"
      >
        <Chevron direction="left" />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => onPageChange(n)}
          className={`border px-3 py-1 ${
            n === page ? "text-black border-gray-600" : "border-none bg-white"
          }`}
        >
          {n}
        </button>
      ))}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="px-3 py-1 disabled:opacity-50 flex items-center justify-center"
      >
        <Chevron direction="right" />
      </button>
    </div>
  );
}
