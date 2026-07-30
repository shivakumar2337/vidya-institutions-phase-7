import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";
export async function GET(){return NextResponse.json(await prisma.testimonial.findMany({orderBy:{createdAt:"desc"}}))}
export async function POST(req:Request){
 const user=requireRole(["ADMIN"]); if(!user)return NextResponse.json({error:"Forbidden"},{status:403});
 try{const d=await req.json();return NextResponse.json(await prisma.testimonial.create({data:{name:d.name,role:d.role||null,message:d.message,isPublished:d.isPublished==="true"||d.isPublished===true}}),{status:201})}
 catch{return NextResponse.json({error:"Could not create testimonial."},{status:400})}
}
