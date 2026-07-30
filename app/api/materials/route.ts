import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET(){return NextResponse.json(await prisma.studyMaterial.findMany({include:{batch:{include:{course:true}}},orderBy:{createdAt:"desc"}}))}
export async function POST(req:Request){try{const d=await req.json();return NextResponse.json(await prisma.studyMaterial.create({data:{batchId:d.batchId,title:d.title,description:d.description||null,fileUrl:d.fileUrl||null}}),{status:201})}catch{return NextResponse.json({error:"Could not add study material."},{status:400})}}