import { prisma } from "@/lib/prisma";

export class BatchRepository {

  async getAll() {
    return prisma.batch.findMany({
      include: {
        course: true,
        trainer: {
          include: {
            user: true,
          },
        },
      },
      orderBy: {
        startDate: "desc",
      },
    });
  }

  async getById(id: string) {
    return prisma.batch.findUnique({
      where: { id },
      include: {
        course: true,
        trainer: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  async create(data: any) {
    return prisma.batch.create({
      data,
    });
  }

  async update(id: string, data: any) {
    return prisma.batch.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.batch.delete({
      where: { id },
    });
  }
}