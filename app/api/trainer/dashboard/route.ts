import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {

  const u = await verifyToken(
    cookies().get("vidya_session")?.value || ""
  );

  if (!u || u.role !== "TRAINER") {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const trainer = await prisma.trainer.findUnique({
    where: {
      userId: u.id,
    },
    include: {
      user: true,
      batches: true,
    },
  });

  return NextResponse.json(trainer);
}