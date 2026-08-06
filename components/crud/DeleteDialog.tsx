"use client";

import { Button } from "../ui";

interface DeleteDialogProps {
  open: boolean;
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteDialog({
  open,
  title,
  onCancel,
  onConfirm,
}: DeleteDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40">

      <div className="rounded-lg bg-white p-6 w-96">

        <h2 className="text-lg font-bold">

          {title}

        </h2>

        <p className="mt-2">

          Are you sure?

        </p>

        <div className="mt-6 flex justify-end gap-3">

          <Button
            variant="secondary"
            onClick={onCancel}
          >
            Cancel
          </Button>

          <Button
            variant="danger"
            onClick={onConfirm}
          >
            Delete
          </Button>

        </div>

      </div>

    </div>
  );
}