"use client";

import { ChangeEvent, useRef } from "react";

interface FileUploadProps {
  label: string;
  fileName?: string;
  accept?: string;
  onChange: (file: File | null) => void;
}

export default function FileUpload({
  label,
  fileName,
  accept = ".pdf,.png,.jpg,.jpeg",
  onChange,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      onChange(e.target.files[0]);
    }
  }

  return (
    <div className="rounded-xl border border-[#D9C6A5] bg-[#FFFDF9] p-5 shadow-sm">

      <label className="mb-3 block text-sm font-semibold text-[#5B0016]">
        {label}
      </label>

      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-lg border-2 border-dashed border-[#D8C39A] bg-white p-8 text-center transition hover:border-[#7A0019] hover:bg-[#FFF8EF]"
      >

        <div className="text-5xl">📄</div>

        <p className="mt-3 text-lg font-semibold text-[#5B0016]">
          Click to Upload
        </p>

        <p className="mt-1 text-sm text-gray-500">
          PDF, JPG, PNG (Maximum 5 MB)
        </p>

        {fileName && (
          <div className="mt-5 rounded-lg bg-green-50 p-3 text-green-700">
            Selected File
            <br />
            <strong>{fileName}</strong>
          </div>
        )}

      </div>

      <input
        ref={inputRef}
        hidden
        type="file"
        accept={accept}
        onChange={handleChange}
      />

    </div>
  );
}