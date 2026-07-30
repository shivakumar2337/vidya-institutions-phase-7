import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";

export async function GET(_:Request,{params}:{params:{id:string}}){
 const user=requireRole(["ADMIN","TRAINER","STUDENT"]); if(!user)return NextResponse.json({error:"Forbidden"},{status:403});
 const c=await prisma.certificate.findUnique({where:{id:params.id},include:{enrollment:{include:{student:{include:{user:true}},batch:{include:{course:true}}}}}});
 if(!c||c.status!=="ISSUED")return NextResponse.json({error:"Issued certificate not found."},{status:404});
 const pdf=await PDFDocument.create(), page=pdf.addPage([842,595]);
 const serif=await pdf.embedFont(StandardFonts.TimesRoman), bold=await pdf.embedFont(StandardFonts.TimesRomanBold);
 page.drawRectangle({x:20,y:20,width:802,height:555,borderWidth:4,borderColor:rgb(.36,0,.03)});
 page.drawRectangle({x:32,y:32,width:778,height:531,borderWidth:1.5,borderColor:rgb(.78,.57,.10)});
 page.drawText("VIDYA INSTITUTIONS",{x:260,y:490,size:28,font:bold,color:rgb(.36,0,.03)});
 page.drawText("Inspiring Minds. Empowering Futures.",{x:305,y:462,size:12,font:serif,color:rgb(.55,.39,.05)});
 page.drawText("CERTIFICATE OF COMPLETION",{x:250,y:390,size:24,font:bold,color:rgb(.36,0,.03)});
 page.drawText("This is to certify that",{x:345,y:345,size:14,font:serif});
 page.drawText(c.enrollment.student.user.name,{x:270,y:300,size:30,font:bold,color:rgb(.36,0,.03)});
 page.drawText("has successfully completed the training program",{x:275,y:260,size:14,font:serif});
 page.drawText(c.enrollment.batch.course.title,{x:285,y:215,size:24,font:bold,color:rgb(.55,.39,.05)});
 page.drawText(`Certificate No: ${c.certificateNo}`,{x:80,y:90,size:11,font:serif});
 page.drawText(`Issued: ${c.issuedAt?c.issuedAt.toLocaleDateString():""}`,{x:650,y:90,size:11,font:serif});
 const bytes=await pdf.save();
 return new NextResponse(Buffer.from(bytes),{headers:{"Content-Type":"application/pdf","Content-Disposition":`attachment; filename="${c.certificateNo}.pdf"`}});
}
