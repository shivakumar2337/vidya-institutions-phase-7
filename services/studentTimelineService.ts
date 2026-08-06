import { prisma } from "@/lib/prisma";

export async function addTimeline(

studentId:string,

title:string,

category:string,

description?:string

){

return prisma.studentTimeline.create({

data:{

studentId,

title,

category,

description

}

})

}