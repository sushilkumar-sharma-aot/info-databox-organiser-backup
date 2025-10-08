import { User } from "@/types";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth-options";

export async function getUser(): Promise<User | null> {
  const user: any = await getServerSession(authOptions as any);
  const token = user?.user?.accessToken || null;
  if (!token) return null;
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/users/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!res.ok) return null;

    return res.json();
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
}
