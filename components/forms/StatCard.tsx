"use client";

interface Props {
  title: string;
  value: string | number;
}

export default function StatCard({
  title,
  value,
}: Props) {
  return (
    <div className="rounded-xl border border-[#E8D8B5] bg-white p-6 shadow-sm">

      <h3 className="text-sm text-gray-500">
        {title}
      </h3>

      <p className="mt-3 text-3xl font-bold text-[#5B0016]">
        {value}
      </p>

    </div>
  );
}