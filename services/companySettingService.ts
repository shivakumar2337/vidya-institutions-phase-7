import { CompanySettingRepository } from "@/repositories/companySettingRepository";

export class CompanySettingService {

  private repository = new CompanySettingRepository();

  async getSettings() {
    return this.repository.get();
  }

  async createSettings(data: any) {
    return this.repository.create(data);
  }

  async updateSettings(id: string, data: any) {
    return this.repository.update(id, data);
  }

}