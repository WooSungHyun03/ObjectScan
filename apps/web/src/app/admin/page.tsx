import { redirect, notFound } from "next/navigation";
import { ProtectedWorkspace } from "@/components/protected-workspace";
import { AdminPanel } from "@/components/admin-panel";
import { currentUser } from "@/lib/supabase/server";
import { operator } from "@/lib/server/guards";
export const dynamic = "force-dynamic";
export default async function Page() {
  if (!(await currentUser())) redirect("/login?next=%2Fadmin");
  try {
    await operator();
  } catch {
    // Same 404 as the admin API: do not reveal the operator console to non-admins.
    notFound();
  }
  return (
    <ProtectedWorkspace next="/admin">
      <AdminPanel />
    </ProtectedWorkspace>
  );
}
