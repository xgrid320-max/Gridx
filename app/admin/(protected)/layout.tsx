import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isValidSessionToken, COOKIE_NAME } from "@/lib/admin-auth";

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;

  if (!isValidSessionToken(token)) {
    redirect("/admin/login");
  }

  return <>{children}</>;
}
