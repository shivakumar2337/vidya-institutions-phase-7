import { z } from "zod";

export const attendanceSchema = z.object({
  attendanceDate: z.string(),
  status: z.enum([
    "PRESENT",
    "ABSENT",
    "LATE",
    "LEAVE",
    "HOLIDAY",
    "HALF_DAY",
  ]),
  remarks: z.string().optional(),
});