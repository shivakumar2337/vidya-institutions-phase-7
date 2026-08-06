import { TrainerInput } from "@/types/trainer";

export function validateTrainer(
  trainer: TrainerInput
) {
  if (!trainer.name.trim()) {
    throw new Error("Trainer name is required.");
  }

  if (!trainer.email.trim()) {
    throw new Error("Email is required.");
  }

  if (!trainer.phone.trim()) {
    throw new Error("Phone is required.");
  }
}