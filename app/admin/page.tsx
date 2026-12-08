import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminClient from "./admin-client";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin");

  const { data, error } = await supabase.rpc("novara_admin_overview");
  return <AdminClient
    initialData={error ? null : data}
    accessError={error?.message ?? null}
    founderUserId={user.id}
  />;
}
