import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";

export async function GET(){
  if(!requireRole(["ADMIN"])) return NextResponse.json({error:"Forbidden"},{status:403});
  return NextResponse.json(await prisma.enquiry.findMany({orderBy:{createdAt:"desc"}}));
}
export async function POST(req:Request){
  try{
    const d=await req.json();
    if(!d.name||!d.phone) return NextResponse.json({error:"Name and phone are required."},{status:400});
    return NextResponse.json(await prisma.enquiry.create({data:{name:d.name,phone:d.phone,email:d.email||null,message:d.message||null}}),{status:201});
  }catch{return NextResponse.json({error:"Could not submit enquiry."},{status:400})}
}
