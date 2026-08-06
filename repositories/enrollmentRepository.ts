import { prisma } from "@/lib/prisma";

export class EnrollmentRepository {

  async getAll() {
    return prisma.enrollment.findMany({
      include: {
        student: {
          include: {
            user: true,
          },
        },
        batch: {
          include: {
            course: true,
          },
        },
      },
      orderBy: {
        id: "desc",
      },
    });
  }

  async getById(id: string) {
    return prisma.enrollment.findUnique({
      where: { id },
      include: {
        student: {
          include: {
            user: true,
          },
        },
        batch: {
          include: {
            course: true,
          },
        },
      },
    });
  }

  async create(data: any) {
    return prisma.enrollment.create({
      data,
      include: {
        student: {
          include: {
            user: true,
          },
        },
        batch: {
          include: {
            course: true,
          },
        },
      },
    });
  }

  async update(id: string, data: any) {
    return prisma.enrollment.update({
      where: { id },
      data,
      include: {
        student: {
          include: {
            user: true,
          },
        },
        batch: {
          include: {
            course: true,
          },
        },
      },
    });
  }

  async delete(id: string) {
    return prisma.enrollment.delete({
      where: { id },
    });
  }

}