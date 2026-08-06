import { prisma } from "@/lib/prisma";

export class TrainerRepository {

  async getAll() {
    return prisma.trainer.findMany({
      include: {
        user: true,
        batches: true,
      },
      orderBy: {
        id: "desc",
      },
    });
  }

  async getById(id: string) {
    return prisma.trainer.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });
  }

  async create(data: any) {
    return prisma.trainer.create({
      data,
    });
  }

  async update(
  id: string,
  data: {
    name: string;
    email: string;
    bio?: string;
    passwordHash?: string;
  }
) {
  return prisma.$transaction(async (tx) => {

    const trainer = await tx.trainer.findUnique({
      where: { id },
    });

    if (!trainer) {
      throw new Error("Trainer not found.");
    }

    await tx.user.update({
      where: {
        id: trainer.userId,
      },
      data: {
        name: data.name,
        email: data.email,

        ...(data.passwordHash
          ? {
              passwordHash: data.passwordHash,
            }
          : {}),
      },
    });

    return tx.trainer.update({
      where: { id },
      data: {
        bio: data.bio,
      },
      include: {
        user: true,
      },
    });

  });
}

  async delete(id: string) {
    return prisma.trainer.delete({
      where: { id },
    });
  }

}