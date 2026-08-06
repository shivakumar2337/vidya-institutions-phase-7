import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signToken } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    console.log("Email Entered:", email);

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    console.log("User Found:", user);

    if (!user) {
      console.log("User NOT Found");
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const passwordMatch = await bcrypt.compare(password, user.passwordHash);

    console.log("Password Match:", passwordMatch);

    if (!passwordMatch) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    console.log("Creating JWT...");

    const token = await signToken({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    console.log("JWT Created Successfully");

    const response = NextResponse.json({
      ok: true,
      role: user.role,
    });

    response.cookies.set("vidya_session", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 8,
      path: "/",
    });

    console.log("Login Successful");

    return response;
  } catch (error) {
  console.error("LOGIN ERROR");
  console.error(error);

  if (error instanceof Error) {
    console.error(error.message);
    console.error(error.stack);
  }

  return NextResponse.json(
    {
      error: "Unable to login.",
    },
    {
      status: 500,
    }
  );
  }
}