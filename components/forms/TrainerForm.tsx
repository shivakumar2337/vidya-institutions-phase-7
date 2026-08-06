"use client";

import { useEffect, useState } from "react";
import type { TrainerRow } from "@/app/admin/trainers/columns";

interface TrainerFormProps {
  trainer?: TrainerRow | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function TrainerForm({
  trainer,
  onSubmit,
  onCancel,
}: TrainerFormProps) {

  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    bio: "",
    password: "",
  });

  useEffect(() => {

    if (trainer) {

      setForm({
        id: trainer.id,
        name: trainer.name,
        email: trainer.email,
        bio: trainer.bio,
        password: "",
      });

    }

  }, [trainer]);

  function change(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  }

  function submit(e: React.FormEvent) {

    e.preventDefault();

    onSubmit(form);

  }

  return (

    <form
      onSubmit={submit}
      className="space-y-4"
    >

      <div>

        <label>Name</label>

        <input
          name="name"
          value={form.name}
          onChange={change}
          className="w-full rounded border p-2"
        />

      </div>

      <div>

        <label>Email</label>

        <input
          name="email"
          value={form.email}
          onChange={change}
          className="w-full rounded border p-2"
        />

      </div>

      <div>

        <label>Bio</label>

        <textarea
          name="bio"
          value={form.bio}
          onChange={change}
          className="w-full rounded border p-2"
        />

      </div>

      {!trainer && (

        <div>

          <label>Password</label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={change}
            className="w-full rounded border p-2"
          />

        </div>

      )}

      <div className="flex justify-end gap-3">

        <button
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Save Trainer
        </button>

      </div>

    </form>

  );

}