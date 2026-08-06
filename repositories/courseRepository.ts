import { prisma } from "@/lib/prisma";

export class CourseRepository {

  async getAll() {
    return prisma.course.findMany({
      orderBy: {
        title: "asc",
      },
    });
  }

  async getById(id: string) {
    return prisma.course.findUnique({
      where: { id },
    });
  }

  async create(data: any) {
    return prisma.course.create({
      data,
    });
  }

  async update(id: string, data: any) {
    return prisma.course.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.course.delete({
      where: { id },
    });
  }

}