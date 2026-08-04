"use client";

interface ToastProps {
  message: string;
  type?: "success" | "error";
}

export default function Toast({
  message,
  type = "success",
}: ToastProps) {
  return (
    <div
      className={`fixed top-6 right-6 z-50 rounded-lg px-5 py-3 shadow-xl text-white
      ${
        type === "success"
          ? "bg-green-600"
          : "bg-red-600"
      }`}
    >
      {message}
    </div>
  );
}