"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Building2, ExternalLink, Mail, Phone, RefreshCw, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Lead={id:string;business_name:string;contact_name:string;email:string;phone:string;interest:string;message:string;status:string;created_at:string};
const labels:Record<string,string>={new:"Novo",contacted:"Contactado",qualified:"Qualificado",closed:"Fechado",spam:"Spam"};
export default function LeadsClient({initialLeads,loadError}:{initialLeads:Lead[];loadError:string|null}) {
 const router=useRouter(); const [leads,setLeads]=useState(initialLeads); const [error,setError]=useState(loadError); const [saving,setSaving]=useState<string|null>(null);
 async function changeStatus(id:string,status:string) {
  setSaving(id);setError(null);
  const {error}=await createClient().rpc("novara_admin_update_sponsor_lead_status",{p_lead_id:id,p_status:status});
  setSaving(null); if(error){setError(error.message);return;}
  setLeads(current=>current.map(x=>x.id===id?{...x,status}:x));
 }
 const date=(v:string)=>new Intl.DateTimeFormat("pt-AO",{dateStyle:"medium",timeStyle:"short"}).format(new Date(v));
 return <main className="min-h-screen bg-[#09090b] px-4 py-8 text-white sm:px-7"><div className="mx-auto max-w-6xl">
  <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6"><div><Link href="/admin" className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-white"><ArrowLeft size={14}/> Painel do fundador</Link><h1 className="mt-4 text-3xl font-black">Pedidos de parceria</h1><p className="mt-2 text-sm text-zinc-500">Contactos recebidos através da página pública da NOVARA PLAY.</p></div><button onClick={()=>router.refresh()} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-xs font-bold"><RefreshCw size={14}/> Actualizar</button></header>
  <div className="mt-6 grid gap-3 sm:grid-cols-3"><Summary label="Total de pedidos" value={String(leads.length)}/><Summary label="Novos pedidos" value={String(leads.filter(x=>x.status==="new").length)}/><Summary label="Em acompanhamento" value={String(leads.filter(x=>["contacted","qualified"].includes(x.status)).length)}/></div>
  {error&&<p role="alert" className="mt-5 rounded-xl border border-rose-300/20 bg-rose-300/5 p-4 text-sm text-rose-200">Não foi possível carregar ou actualizar os pedidos: {error}</p>}
  <section className="mt-7 space-y-4">{leads.length===0?<div className="rounded-3xl border border-dashed border-white/10 p-12 text-center"><Building2 className="mx-auto text-zinc-600" size={30}/><h2 className="mt-4 font-bold">Ainda não recebeste propostas.</h2><p className="mt-2 text-sm text-zinc-500">Quando uma empresa preencher o formulário, o pedido aparecerá aqui.</p><Link href="/parcerias" className="mt-5 inline-flex text-sm font-bold text-lime-300">Ver página pública ↗</Link></div>:leads.map(lead=><article key={lead.id} className="rounded-3xl border border-white/10 bg-[#121218] p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-lg font-black">{lead.business_name}</p><p className="mt-1 text-sm text-zinc-400">{lead.contact_name} · {lead.interest}</p><p className="mt-2 text-[10px] text-zinc-600">{date(lead.created_at)}</p></div><select aria-label="Estado do pedido" disabled={saving===lead.id} value={lead.status} onChange={e=>changeStatus(lead.id,e.target.value)} className="rounded-xl border border-white/10 bg-[#0b0b10] px-3 py-2 text-xs font-bold text-white">{Object.entries(labels).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></div><div className="mt-5 flex flex-wrap gap-4 text-xs"><a href={`mailto:${lead.email}`} className="inline-flex items-center gap-2 text-cyan-300"><Mail size={14}/>{lead.email}</a><a href={`tel:${lead.phone}`} className="inline-flex items-center gap-2 text-cyan-300"><Phone size={14}/>{lead.phone}</a></div>{lead.message&&<p className="mt-4 whitespace-pre-wrap rounded-xl bg-black/25 p-4 text-sm leading-6 text-zinc-400">{lead.message}</p>}</article>)}</section>
  <footer className="mt-8 flex items-center gap-2 border-t border-white/10 pt-5 text-[10px] text-zinc-600"><ShieldCheck size={13}/> Acesso reservado ao administrador autorizado.</footer>
 </div></main>;
}
function Summary({label,value}:{label:string;value:string}){return <div className="rounded-2xl border border-white/10 bg-[#121218] p-5"><p className="text-xs text-zinc-500">{label}</p><p className="mt-2 text-2xl font-black">{value}</p></div>}
