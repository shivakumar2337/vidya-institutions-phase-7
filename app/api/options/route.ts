import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET(){
const [students, trainers, courses, batches, enrollments] = await Promise.all([
  prisma.student.findMany({ include: { user: true } }),
  prisma.trainer.findMany({ include: { user: true } }),
  prisma.course.findMany(),
  prisma.batch.findMany({ include: { course: true } }),
  prisma.enrollment.findMany({
    include: {
      student: { include: { user: true } },
      batch: { include: { course: true } },
    },
  }),
]);
  return NextResponse.json({
    students:students.map(x=>({value:x.id,label:`${x.user.name} — ${x.user.email}`})),
    trainers:trainers.map(x=>({value:x.id,label:x.user.name})),
    courses:courses.map(x=>({value:x.id,label:x.title})),
    batches:batches.map(x=>({value:x.id,label:`${x.name} — ${x.course.title}`})),
   enrollments: enrollments.map(x => ({
  value: x.id,
  label: `${x.student.user.name} — ${x.batch.name}`
}))
  });
}