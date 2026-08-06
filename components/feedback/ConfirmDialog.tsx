"use client";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {

  if (!open) return null;

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="w-full max-w-md rounded-lg bg-white shadow-xl">

        <div className="border-b p-5">

          <h2 className="text-xl font-semibold">
            {title}
          </h2>

        </div>

        <div className="p-6">

          <p className="text-gray-600">
            {message}
          </p>

        </div>

        <div className="flex justify-end gap-3 border-t p-5">

          <button
            onClick={onCancel}
            className="rounded border px-4 py-2 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Delete
          </button>

        </div>

      </div>

    </div>

  );

}