import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LeadsClient from "./leads-client";

export default async function SponsorLeadsPage() {
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user) redirect("/login?next=/admin/leads");
 const {data,error}=await supabase.rpc("novara_admin_list_sponsor_leads");
 return <LeadsClient initialLeads={error?[]:data??[]} loadError={error?.message??null}/>;
}
