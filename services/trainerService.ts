import bcrypt from "bcryptjs";
import { TrainerRepository } from "@/repositories/trainerRepository";

export class TrainerService {

  private repository = new TrainerRepository();

  async getTrainers() {
    return this.repository.getAll();
  }

  async getTrainer(id: string) {
    return this.repository.getById(id);
  }

  async createTrainer(data: any) {
    return this.repository.create(data);
  }

  async updateTrainer(id: string, data: any) {

    let passwordHash: string | undefined;

    if (data.password && data.password.trim() !== "") {
      passwordHash = await bcrypt.hash(data.password, 10);
    }

    return this.repository.update(id, {
      name: data.name,
      email: data.email,
      bio: data.bio,
      passwordHash,
    });
  }

  async deleteTrainer(id: string) {
    return this.repository.delete(id);
  }

}