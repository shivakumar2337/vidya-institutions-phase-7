import { Column } from "@/components/crud/DataTable";

export interface TrainerRow {
  id: string;
  name: string;
  email: string;
  bio: string;
}

export const trainerColumns: Column<TrainerRow>[] = [
  {
    key: "name",
    header: "Trainer Name",
  },
  {
    key: "email",
    header: "Email",
  },
  {
    key: "bio",
    header: "Bio",
  },
  {
    key: "id",
    header: "Actions",
  },
];