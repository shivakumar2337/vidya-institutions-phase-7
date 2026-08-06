import { BatchInput } from "@/types/batch";

export function validateBatch(batch: BatchInput) {

  if (!batch.name.trim()) {
    throw new Error("Batch name is required.");
  }

  if (!batch.courseId) {
    throw new Error("Course is required.");
  }

  if (!batch.startDate) {
    throw new Error("Start date is required.");
  }

}