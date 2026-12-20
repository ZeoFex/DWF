import { getAdminSession } from "@/lib/auth";

/** The signed-in admin, or null. Used to label problem reports. */
export async function currentAdmin(): Promise<{ id: string; name: string } | null> {
  const s = await getAdminSession();
  return s ? { id: s.sub, name: `${s.name} (${s.role})` } : null;
}
