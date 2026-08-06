"use client";

import React from "react";

interface Props
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export default function TextArea({
  label,
  error,
  className = "",
  ...props
}: Props) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#5B0016]">
        {label}
      </label>

      <textarea
        {...props}
        className={`
          w-full
          rounded-lg
          border
          border-[#D9C6A5]
          px-4
          py-3
          outline-none
          transition
          focus:border-[#7A0019]
          focus:ring-2
          focus:ring-[#7A0019]/20
          ${className}
        `}
      />

      {error && (
        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}