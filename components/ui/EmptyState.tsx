"use client";

interface Props {
  title: string;
}

export default function EmptyState({
  title,
}: Props) {
  return (
    <div className="rounded-xl border border-dashed border-gray-300 py-12 text-center">
      <p className="text-gray-500">
        {title}
      </p>
    </div>
  );
}