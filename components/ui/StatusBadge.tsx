"use client";

interface Props {
  status: string;
}

export default function StatusBadge({
  status,
}: Props) {

  const colors: Record<string, string> = {

    PRESENT: "bg-green-100 text-green-700",

    ABSENT: "bg-red-100 text-red-700",

    LATE: "bg-yellow-100 text-yellow-700",

    LEAVE: "bg-orange-100 text-orange-700",

    HOLIDAY: "bg-blue-100 text-blue-700",

    PAID: "bg-green-100 text-green-700",

    PENDING: "bg-yellow-100 text-yellow-700",

    FAILED: "bg-red-100 text-red-700",
  };

  return (

    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        colors[status] ??
        "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}