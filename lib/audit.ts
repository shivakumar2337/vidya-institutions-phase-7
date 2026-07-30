import { prisma } from "@/lib/prisma";
export async function audit(userId:string|undefined, action:string, entity:string, entityId?:string, details?:unknown){
  try {
    await prisma.auditLog.create({data:{userId,action,entity,entityId,details:details?JSON.stringify(details):null}});
  } catch {
    // Audit failure should not break the primary transaction in this starter build.
  }
}
