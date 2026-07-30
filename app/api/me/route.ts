import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
export async function GET(){
  const token=cookies().get("vidya_session")?.value;
  const user=token?verifyToken(token):null;
  return user?NextResponse.json(user):NextResponse.json({error:"Unauthorized"},{status:401});
}