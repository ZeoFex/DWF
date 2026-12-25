import { siteConfig } from "@/content/site";
import { getAdminSession } from "@/lib/auth";

/** The client shown on problem reports in the ZeoFex Workspace. */
export const CLIENT_NAME = siteConfig.name;

/** The signed-in admin, or null. Used to say who sent a problem report. */
export async function currentAdmin(): Promise<{ id: string; name: string; role: string } | null> {
  const s = await getAdminSession();
  return s ? { id: s.sub, name: s.name || s.email, role: s.role === "SUPER_ADMIN" ? "Super admin" : "Editor" } : null;
}
