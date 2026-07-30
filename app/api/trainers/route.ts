import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function GET() {
  return NextResponse.json(await prisma.trainer.findMany({
    include: { user: { select: { id: true, name: true, email: true, createdAt: true } } }
  }));
}

export async function POST(request: Request) {
  try {
    const { name, email, bio, password } = await request.json();
    const passwordHash = await bcrypt.hash(password, 12);
    const trainer = await prisma.trainer.create({
      data: { bio, user: { create: { name, email: email.toLowerCase(), passwordHash, role: "TRAINER" } } },
      include: { user: { select: { id: true, name: true, email: true } } }
    });
    return NextResponse.json(trainer, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not create trainer." }, { status: 400 });
  }
}
