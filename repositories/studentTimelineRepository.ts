import { prisma } from "@/lib/prisma";

export class StudentTimelineRepository{

async get(studentId:string){

return prisma.studentTimeline.findMany({

where:{studentId},

orderBy:{

createdAt:"desc"

}

})

}

}