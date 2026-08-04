"use client";

import { useEffect, useState } from "react";

import { Modal, Button } from "@/components/ui";
import { Toast } from "@/components/feedback";
import { ConfirmDialog } from "@/components/dialogs";

import TrainerForm from "@/components/forms/TrainerForm";

import {
  SmartCrudPage,
  SearchToolbar,
  Pagination,
} from "@/components/crud";

import TrainerTable from "./TrainerTable";
import type { TrainerRow } from "./columns";

interface Trainer {
  id: string;
  bio: string;

  user: {
    name: string;
    email: string;
  };
}

export default function TrainersPage() {

  const [trainers, setTrainers] =
    useState<TrainerRow[]>([]);

  const [search, setSearch] =
    useState("");

  const [open, setOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedTrainer, setSelectedTrainer] =
    useState<TrainerRow | null>(null);

  const [toast, setToast] =
    useState("");

  const [toastType, setToastType] =
    useState<"success" | "error">("success");// Load Trainers
async function loadTrainers() {
  const response = await fetch("/api/trainers");
  const data = await response.json();

  const rows: TrainerRow[] = data.map((trainer: Trainer) => ({
    id: trainer.id,
    name: trainer.user.name,
    email: trainer.user.email,
    bio: trainer.bio ?? "",
  }));

  setTrainers(rows);
}

// Add / Update Trainer
async function saveTrainer(trainer: any) {
  try {
    const editing = !!trainer.id;

    const response = await fetch(
      editing
        ? `/api/trainers/${trainer.id}`
        : "/api/trainers",
      {
        method: editing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(trainer),
      }
    );

    if (!response.ok) {
      const error = await response.json();

      setToast(error.error ?? "Unable to save trainer.");
      setToastType("error");

      setTimeout(() => setToast(""), 3000);

      return;
    }

    setOpen(false);
    setSelectedTrainer(null);

    await loadTrainers();

    setToast(
      editing
        ? "Trainer updated successfully."
        : "Trainer created successfully."
    );

    setToastType("success");

    setTimeout(() => setToast(""), 3000);

  } catch (error) {
    console.error(error);

    setToast("Network error.");
    setToastType("error");

    setTimeout(() => setToast(""), 3000);
  }
}

// Delete Trainer
async function deleteTrainer() {
  if (!selectedTrainer) return;

  try {
    const response = await fetch(
      `/api/trainers/${selectedTrainer.id}`,
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      const error = await response.json();

      setToast(error.error ?? "Unable to delete trainer.");
      setToastType("error");

      setTimeout(() => setToast(""), 3000);

      return;
    }

    setDeleteOpen(false);
    setSelectedTrainer(null);

    await loadTrainers();

    setToast("Trainer deleted successfully.");
    setToastType("success");

    setTimeout(() => setToast(""), 3000);

  } catch (error) {
    console.error(error);

    setToast("Network error.");
    setToastType("error");

    setTimeout(() => setToast(""), 3000);
  }
}

// Edit Button
function handleEdit(trainer: TrainerRow) {
  setSelectedTrainer(trainer);
  setOpen(true);
}

// Delete Button
function handleDelete(trainer: TrainerRow) {
  setSelectedTrainer(trainer);
  setDeleteOpen(true);
}

useEffect(() => {
  loadTrainers();
}, []);

return (
  <>
    <SmartCrudPage
      title="Trainers"
      toolbar={
        <div className="flex items-center justify-between">

          <SearchToolbar
            search={search}
            onSearchChange={setSearch}
            onRefresh={loadTrainers}
          />

          <Button
            variant="primary"
            onClick={() => {
              setSelectedTrainer(null);
              setOpen(true);
            }}
          >
            + Add Trainer
          </Button>

        </div>
      }

      table={
        <TrainerTable
          data={trainers}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      }

      pagination={
        <Pagination
          page={1}
          totalPages={1}
          onChange={() => {}}
        />
      }
    />

    <Modal
      open={open}
      title={
        selectedTrainer
          ? "Edit Trainer"
          : "Add Trainer"
      }
      onClose={() => {
        setSelectedTrainer(null);
        setOpen(false);
      }}
    >
      <TrainerForm
        trainer={selectedTrainer}
        onSubmit={saveTrainer}
        onCancel={() => {
          setSelectedTrainer(null);
          setOpen(false);
        }}
      />
    </Modal>

    <ConfirmDialog
      open={deleteOpen}
      title="Delete Trainer"
      message={`Are you sure you want to delete "${selectedTrainer?.name}"?`}
      onConfirm={deleteTrainer}
      onCancel={() => {
        setDeleteOpen(false);
        setSelectedTrainer(null);
      }}
    />

    {toast && (
      <Toast
        message={toast}
        type={toastType}
      />
    )}
  </>
);
}