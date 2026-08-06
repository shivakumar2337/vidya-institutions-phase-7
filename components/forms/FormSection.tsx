"use client";

interface Props {
  title: string;
  children: React.ReactNode;
}

export default function FormSection({
  title,
  children,
}: Props) {
  return (
    <div className="md:col-span-2 xl:col-span-3">

      <h2 className="mb-6 mt-8 border-b border-[#D8C39A] pb-3 text-xl font-bold text-[#5B0016]">
        {title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {children}
      </div>

    </div>
  );
}