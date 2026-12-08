import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import BrainMasterClient from "./brain-client";

export default async function BrainMasterPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/games/brain-master");
  return <BrainMasterClient />;
}
