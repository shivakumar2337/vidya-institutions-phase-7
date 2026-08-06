"use client";

import React from "react";

interface Props
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  children: React.ReactNode;
  error?: string;
  helperText?: string;
}

export default function Select({
  label,
  children,
   error,
  helperText,
  className = "",
  ...props
}: Props) {
  return (
    <div className="space-y-1">

      <label className="block text-sm font-semibold text-[#5B0016]">
        {label}
      </label>

      <select
        {...props}
        className={`
          w-full
          rounded-lg
          border
          px-4
          py-3
          bg-white
          outline-none
          transition

          ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-200"
              : "border-[#D9C6A5] focus:border-[#7A0019] focus:ring-[#7A0019]/20"
          }

          focus:ring-2

          ${className}
        `}
      >
        {children}
      </select>

      {error ? (
        <p className="text-sm text-red-600">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-sm text-gray-500">
          {helperText}
        </p>
      ) : null}

    </div>
  );
}