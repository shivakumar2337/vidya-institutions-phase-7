import { cookies } from "next/headers";
import { verifyToken, SessionUser } from "@/lib/auth";

export async function currentUser(): Promise<SessionUser | null> {
  const cookieStore = cookies();
const token = cookieStore.get("vidya_session")?.value || "";

  if (!token) {
    return null;
  }

  return await verifyToken(token);
}

export async function requireRole(
  roles: SessionUser["role"][]
): Promise<SessionUser | null> {
  const user = await currentUser();

  if (!user) {
    return null;
  }

  if (!roles.includes(user.role)) {
    return null;
  }

  return user;
}