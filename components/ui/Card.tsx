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
        "border",
        "bg-white",
        "shadow-sm",
        className
      )}
    >
      {title && (
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold">
            {title}
          </h2>
        </div>
      )}

      <div className="p-6">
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