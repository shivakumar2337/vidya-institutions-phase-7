"use client";

interface Props {
  onChange?: (file: File | null) => void;
}

export default function UploadBox({
  onChange,
}: Props) {
  return (
    <div className="rounded-xl border-2 border-dashed border-[#D8C39A] bg-[#FFFDF9] p-8 text-center">

      <input
        type="file"
        onChange={(e) =>
          onChange?.(e.target.files?.[0] ?? null)
        }
      />

      <p className="mt-4 text-sm text-gray-500">
        Upload PDF, JPG, PNG, DOC or DOCX
      </p>

    </div>
  );
}