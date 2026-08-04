import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";
import { audit } from "@/lib/audit";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const user = await requireRole(["ADMIN"]);

  if (!user) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const d = await req.json();

  const row = await prisma.enquiry.update({
    where: {
      id: params.id,
    },
    data: {
      status: d.status,
      notes: d.notes || null,
    },
  });

  await audit(
    user.id,
    "UPDATE",
    "Enquiry",
    row.id,
    d
  );

  return NextResponse.json(row);
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  const user = await requireRole(["ADMIN"]);

  if (!user) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  await prisma.enquiry.delete({
    where: {
      id: params.id,
    },
  });

  await audit(
    user.id,
    "DELETE",
    "Enquiry",
    params.id
  );

  return NextResponse.json({
    ok: true,
  });
}