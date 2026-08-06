"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBox({
  value,
  onChange,
}: Props) {
  return (
    <input
      type="search"
      placeholder="Search..."
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      className="w-full rounded-lg border border-[#D9C6A5] px-4 py-3 focus:border-[#7A0019] focus:outline-none"
    />
  );
}