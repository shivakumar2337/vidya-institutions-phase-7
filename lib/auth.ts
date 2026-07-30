import { SignJWT, jwtVerify } from "jose";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "TRAINER" | "STUDENT";
};

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export async function signToken(user: SessionUser) {
  return await new SignJWT(user)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret);
}

export async function verifyToken(
  token: string
): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, secret);

    return payload as unknown as SessionUser;
  } catch (err) {
    console.error("JWT Verify Error:", err);
    return null;
  }
}