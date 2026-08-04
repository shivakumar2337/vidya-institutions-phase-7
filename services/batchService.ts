import { BatchRepository } from "@/repositories/batchRepository";
import { BatchInput } from "@/types/batch";
import { validateBatch } from "@/validators/batch";
import { toDate } from "@/utils/dates";

export class BatchService {

  private repository = new BatchRepository();

  async getBatches() {
    return this.repository.getAll();
  }

  async getBatch(id: string) {
    return this.repository.getById(id);
  }

  async createBatch(batch: BatchInput) {

  validateBatch(batch);

  return this.repository.create({

    ...batch,

    startDate: toDate(batch.startDate),
endDate: toDate(batch.endDate),
      

  });

}

async updateBatch(
  id: string,
  batch: BatchInput
) {

  validateBatch(batch);

  return this.repository.update(id, {

    ...batch,

    startDate: toDate(batch.startDate),
endDate: toDate(batch.endDate),
     

  });

}

  async deleteBatch(id: string) {
    return this.repository.delete(id);
  }
}