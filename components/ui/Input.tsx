"use client";

import React, { forwardRef } from "react";
import { cn } from "../../utils/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      className,
      id,
      ...props
    },
    ref
  ) => {
    return (
      <div className="space-y-1">
        {label && (
          <label
            htmlFor={id}
            className="block text-sm font-medium text-gray-700"
          >
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={id}
          className={cn(
            "w-full rounded-md border border-gray-300 px-3 py-2",
            "focus:outline-none",
            "focus:ring-2",
            "focus:ring-blue-500",
            "focus:border-blue-500",
            "disabled:bg-gray-100",
            "disabled:cursor-not-allowed",
            error && "border-red-500",
            className
          )}
          {...props}
        />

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
);

Input.displayName = "Input";

export default Input;