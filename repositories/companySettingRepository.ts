import { prisma } from "@/lib/prisma";

export class CompanySettingRepository {

  async get() {
    return prisma.companySetting.findFirst();
  }

  async create(data: any) {
    return prisma.companySetting.create({
      data,
    });
  }

  async update(id: string, data: any) {
    return prisma.companySetting.update({
      where: { id },
      data,
    });
  }

}