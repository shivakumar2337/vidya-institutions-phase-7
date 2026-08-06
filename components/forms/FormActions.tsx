"use client";

interface Props {
  children: React.ReactNode;
}

export default function FormActions({
  children,
}: Props) {
  return (
    <div className="mt-8 flex justify-end border-t border-[#E8D8B5] pt-6">
      {children}
    </div>
  );
}