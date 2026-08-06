"use client";

interface Props {
  page: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
}

export default function Pagination({
  page,
  totalPages,
  onPrevious,
  onNext,
}: Props) {
  return (
    <div className="flex items-center justify-between mt-6">
      <button
        onClick={onPrevious}
        disabled={page === 1}
        className="rounded bg-gray-100 px-4 py-2 disabled:opacity-50"
      >
        Previous
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button
        onClick={onNext}
        disabled={page === totalPages}
        className="rounded bg-[#7A0019] px-4 py-2 text-white disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}