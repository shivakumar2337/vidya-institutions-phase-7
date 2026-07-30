import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";

export async function GET() {
  const user = await requireRole(["ADMIN"]);

  if (!user) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const logs = await prisma.auditLog.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 200,
  });

  return NextResponse.json(logs);
}