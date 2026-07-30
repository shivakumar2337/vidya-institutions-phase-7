import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
export async function GET(){
  const u=verifyToken(cookies().get("vidya_session")?.value||"");
  if(!u||u.role!=="STUDENT")return NextResponse.json({error:"Unauthorized"},{status:401});
  const student=await prisma.student.findUnique({where:{userId:u.id},include:{user:true,enrollments:{include:{batch:{include:{course:true,materials:true,assignments:true}},attendances:true,progress:true}}}});
  return NextResponse.json(student);
}