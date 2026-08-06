import React from "react";
import { cn } from "../../utils/cn";

interface CardProps {
  children: React.ReactNode;
  title?: string;
  footer?: React.ReactNode;
  className?: string;
}

export default function Card({
  children,
  title,
  footer,
  className,
}: CardProps) {
  return (
    <div
      className={cn(
  "rounded-lg",
   "border border-[#E8D8B5]",
  "border-gray-200",
  "bg-white",
  "shadow-lg",
  className
)}
    >
      {title && (
        <div className="border-b px-8 py-5">
          <h2 className="text-lg font-semibold">
            {title}
          </h2>
        </div>
      )}

      <div className="p-8">
        {children}
      </div>

      {footer && (
        <div className="border-t px-6 py-4">
          {footer}
        </div>
      )}
    </div>
  );
}
