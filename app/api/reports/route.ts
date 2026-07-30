import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET(){
 const [students,trainers,courses,batches,enrollments,payments,certificates,attendance]=await Promise.all([
  prisma.student.count(),prisma.trainer.count(),prisma.course.count(),prisma.batch.count(),
  prisma.enrollment.count(),prisma.payment.findMany(),prisma.certificate.count({where:{status:"ISSUED"}}),
  prisma.attendance.groupBy({by:["status"],_count:{status:true}})
 ]);
 const revenue=payments.reduce((s,p)=>s+Number(p.amount),0);
 return NextResponse.json({students,trainers,courses,batches,enrollments,revenue,certificates,attendance});
}