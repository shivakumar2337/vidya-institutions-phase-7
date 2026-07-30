import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const students = await prisma.student.findMany({
    include: { user: { select: { id: true, name: true, email: true, createdAt: true } } },
    orderBy: { user: { createdAt: "desc" } }
  });
  return NextResponse.json(students);
}

export async function POST(request: Request) {
  try {
    const { name, email, phone, password } = await request.json();
    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email and password are required." }, { status: 400 });
    }
    const passwordHash = await bcrypt.hash(password, 12);
    const student = await prisma.student.create({
      data: {
        phone,
        user: { create: { name, email: email.toLowerCase(), passwordHash, role: "STUDENT" } }
      },
      include: { user: { select: { id: true, name: true, email: true, createdAt: true } } }
    });
    return NextResponse.json(student, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not create student. Email may already exist." }, { status: 400 });
  }
}
