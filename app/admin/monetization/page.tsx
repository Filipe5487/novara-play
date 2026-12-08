import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SponsorshipClient from "./sponsorship-client";

export default async function SponsorshipPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin/monetization");
  const { data, error } = await supabase.rpc("novara_admin_sponsorship_overview");
  return <main className="min-h-screen bg-[#09090b] px-4 py-8 text-white sm:px-7"><div className="mx-auto max-w-7xl"><Link href="/admin" className="text-sm font-bold text-zinc-400">← Voltar ao painel do fundador</Link><SponsorshipClient initialData={error ? null : data} loadError={error?.message ?? null}/></div></main>;
}
