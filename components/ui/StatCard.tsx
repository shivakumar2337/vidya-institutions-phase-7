"use client";

interface Props {
  title: string;
  value: string | number;
  color?: string;
  icon?: React.ReactNode;
}

export default function StatCard({
  title,
  value,
  color = "#7A0019",
  icon,
}: Props) {
  return (
    <div className="rounded-xl border border-[#E8D8B5] bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2
            className="mt-2 text-3xl font-bold"
            style={{ color }}
          >
            {value}
          </h2>
        </div>

        {icon && (
          <div className="text-4xl">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}