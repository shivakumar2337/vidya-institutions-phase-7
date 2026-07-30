import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";

export async function GET(_:Request,{params}:{params:{id:string}}){
 if(!requireRole(["ADMIN","STUDENT"]))return NextResponse.json({error:"Forbidden"},{status:403});
 const p=await prisma.payment.findUnique({where:{id:params.id},include:{enrollment:{include:{student:{include:{user:true}},batch:{include:{course:true}}}}}});
 if(!p)return NextResponse.json({error:"Payment not found."},{status:404});
 const pdf=await PDFDocument.create(),page=pdf.addPage([595,420]),font=await pdf.embedFont(StandardFonts.Helvetica),bold=await pdf.embedFont(StandardFonts.HelveticaBold);
 page.drawRectangle({x:20,y:20,width:555,height:380,borderWidth:2,borderColor:rgb(.36,0,.03)});
 page.drawText("VIDYA INSTITUTIONS",{x:170,y:355,size:24,font:bold,color:rgb(.36,0,.03)});
 page.drawText("PAYMENT RECEIPT",{x:215,y:315,size:18,font:bold});
 const lines=[
  `Student: ${p.enrollment.student.user.name}`,
  `Course: ${p.enrollment.batch.course.title}`,
  `Batch: ${p.enrollment.batch.name}`,
  `Amount Paid: INR ${Number(p.amount).toFixed(2)}`,
  `Method: ${p.method.replaceAll("_"," ")}`,
  `Reference: ${p.reference||"N/A"}`,
  `Date: ${p.paidAt.toLocaleDateString()}`
 ];
 lines.forEach((x,i)=>page.drawText(x,{x:80,y:270-i*30,size:13,font}));
 const bytes=await pdf.save();
 return new NextResponse(Buffer.from(bytes),{headers:{"Content-Type":"application/pdf","Content-Disposition":`attachment; filename="VIDYA-RECEIPT-${p.id.slice(-8)}.pdf"`}});
}
