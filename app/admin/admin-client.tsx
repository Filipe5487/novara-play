"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowDownLeft, ArrowLeft, ArrowUpRight, BarChart3, Check, CircleDollarSign, Copy, Crown, Gamepad2, LoaderCircle, Plus, RefreshCw, ShieldCheck, Users, Wallet } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Entry = { id:string; type:"income"|"expense"; category:string; description:string; amount:number; currency:string; status:string; occurredAt:string };
type Overview = { currency:string; income:number; expenses:number; operatingResult:number; pendingIncome:number; pendingExpenses:number; players:number; activePlayers7d:number; gamesPlayed:number; completedGames:number; recentEntries:Entry[] };

const money=(value:number)=>new Intl.NumberFormat("pt-AO",{style:"currency",currency:"AOA",maximumFractionDigits:2}).format(value||0);
const date=(value:string)=>new Intl.DateTimeFormat("pt-AO",{dateStyle:"medium",timeStyle:"short"}).format(new Date(value));

export default function AdminClient({initialData,accessError,founderUserId}:{initialData:Overview|null;accessError:string|null;founderUserId:string}) {
  const router=useRouter();
  const [showForm,setShowForm]=useState(false);
  const [type,setType]=useState<"income"|"expense">("income");
  const [category,setCategory]=useState("Patrocínio");
  const [description,setDescription]=useState("");
  const [amount,setAmount]=useState("");
  const [status,setStatus]=useState<"confirmed"|"pending">("confirmed");
  const [saving,setSaving]=useState(false);
  const [message,setMessage]=useState("");
  const [copied,setCopied]=useState(false);

  const setupSql=`insert into private.admin_users (user_id, role) values ('${founderUserId}', 'founder') on conflict (user_id) do update set role = 'founder';`;
  const copySetup=async()=>{await navigator.clipboard.writeText(setupSql);setCopied(true);};

  const saveEntry=async(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault(); setSaving(true); setMessage("");
    const supabase=createClient();
    const {error}=await supabase.rpc("novara_admin_add_finance_entry",{
      p_type:type,p_category:category,p_description:description,p_amount:Number(amount),
      p_occurred_at:new Date().toISOString(),p_status:status
    });
    setSaving(false);
    if(error){setMessage(error.message);return;}
    setMessage("Movimento financeiro registado.");
    setShowForm(false);setDescription("");setAmount("");router.refresh();
  };

  if(!initialData) return <main className="min-h-screen bg-[#09090b] px-5 py-10 text-white"><div className="mx-auto max-w-3xl">
    <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-zinc-500"><ArrowLeft size={16}/> Área do jogador</Link>
    <section className="mt-10 rounded-3xl border border-amber-300/20 bg-[#14131a] p-6 sm:p-9">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-300/10 text-amber-200"><ShieldCheck size={27}/></div>
      <p className="mt-6 text-xs font-black tracking-[.25em] text-amber-200">CONFIGURAÇÃO DO FUNDADOR</p>
      <h1 className="mt-3 text-3xl font-black">Acesso administrativo ainda não activado.</h1>
      <p className="mt-4 text-sm leading-7 text-zinc-400">A tua conta está autenticada, mas ainda não foi registada como proprietária na lista privada de administradores. Para proteger o painel, não existe botão público para conceder este acesso.</p>
      <div className="mt-7 rounded-2xl border border-white/10 bg-black/30 p-4">
        <p className="text-xs font-bold text-zinc-400">1. Abre o SQL Editor do projecto NOVARA PLAY</p>
        <p className="mt-2 text-xs text-zinc-500">2. Copia e executa este comando uma única vez:</p>
        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-all rounded-xl bg-black/40 p-4 text-xs leading-6 text-lime-200">{setupSql}</pre>
        <button onClick={copySetup} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#c7f36b] px-4 py-3 text-xs font-black text-black">{copied?<Check size={15}/>:<Copy size={15}/>} {copied?"COMANDO COPIADO":"COPIAR COMANDO"}</button>
      </div>
      <a href="https://supabase.com/dashboard/project/tpbswznfbhwlfrjosxqh/sql/new" target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-xl border border-white/10 px-5 py-3 text-sm font-bold hover:bg-white/5">Abrir Supabase SQL Editor ↗</a>
      <p className="mt-5 text-xs text-zinc-600">Identificador da tua conta: {founderUserId}</p>
      {accessError && <p className="mt-3 text-xs text-zinc-600">Verificação: {accessError}</p>}
    </section>
  </div></main>;

  const d=initialData;
  return <main className="min-h-screen bg-[#09090b] px-4 py-7 text-white sm:px-7 sm:py-10"><div className="mx-auto max-w-7xl">
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
      <div><Link href="/" className="text-lg font-black">NOVARA <span className="text-[#c7f36b]">PLAY</span></Link><p className="mt-1 text-[10px] font-black tracking-[.25em] text-zinc-500">PAINEL DO FUNDADOR</p></div>
      <div className="flex gap-2"><Link href="/admin/monetization" className="rounded-xl border border-violet-300/20 px-3 py-2 text-xs font-bold text-violet-200">Patrocínios</Link><Link href="/admin/leads" className="rounded-xl border border-cyan-300/20 px-3 py-2 text-xs font-bold text-cyan-200">Pedidos</Link><Link href="/games" className="rounded-xl border border-white/10 px-3 py-2 text-xs font-bold text-zinc-300">Ver plataforma</Link><button onClick={()=>router.refresh()} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-bold"><RefreshCw size={14}/> Actualizar</button></div>
    </header>
    <section className="py-9"><p className="text-xs font-black tracking-[.25em] text-lime-300">VISÃO GERAL DO NEGÓCIO</p><h1 className="mt-3 text-3xl font-black sm:text-5xl">O teu negócio. Os teus números.</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">Acompanha a actividade da comunidade e controla os movimentos financeiros registados na NOVARA PLAY.</p></section>
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Metric label="Receitas confirmadas" value={money(d.income)} Icon={ArrowDownLeft} tone="text-lime-300"/>
      <Metric label="Despesas confirmadas" value={money(d.expenses)} Icon={ArrowUpRight} tone="text-rose-300"/>
      <Metric label="Resultado operacional" value={money(d.operatingResult)} Icon={Wallet} tone={d.operatingResult>=0?"text-lime-300":"text-rose-300"}/>
      <Metric label="Jogadores registados" value={d.players.toLocaleString("pt-AO")} Icon={Users} tone="text-cyan-300"/>
    </section>
    <section className="mt-4 grid gap-4 md:grid-cols-3">
      <SmallMetric label="Jogadores activos · 7 dias" value={d.activePlayers7d.toLocaleString("pt-AO")} note="Com pelo menos uma partida iniciada"/>
      <SmallMetric label="Partidas iniciadas" value={d.gamesPlayed.toLocaleString("pt-AO")} note={`${d.completedGames.toLocaleString("pt-AO")} concluídas`}/>
      <SmallMetric label="Valores pendentes" value={money(d.pendingIncome-d.pendingExpenses)} note={`A receber: ${money(d.pendingIncome)} · A pagar: ${money(d.pendingExpenses)}`}/>
    </section>
    <section className="mt-8 grid gap-5 lg:grid-cols-[1.3fr_.7fr]">
      <div className="rounded-3xl border border-white/10 bg-[#121218] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-black">Movimentos financeiros</h2><p className="mt-1 text-xs text-zinc-500">Registo manual de receitas e despesas em Kz.</p></div><button onClick={()=>setShowForm(!showForm)} className="inline-flex items-center gap-2 rounded-xl bg-[#c7f36b] px-4 py-3 text-xs font-black text-black"><Plus size={15}/> REGISTAR</button></div>
        {message && <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-zinc-300">{message}</p>}
        {showForm && <form onSubmit={saveEntry} className="mt-5 grid gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 sm:grid-cols-2">
          <label className="text-xs text-zinc-400">Tipo<select value={type} onChange={e=>setType(e.target.value as "income"|"expense")} className="mt-2 w-full rounded-xl border border-white/10 bg-[#17171f] p-3 text-sm text-white"><option value="income">Receita</option><option value="expense">Despesa</option></select></label>
          <label className="text-xs text-zinc-400">Categoria<input required minLength={2} maxLength={60} value={category} onChange={e=>setCategory(e.target.value)} placeholder="Ex.: Patrocínio, alojamento" className="mt-2 w-full rounded-xl border border-white/10 bg-[#17171f] p-3 text-sm text-white"/></label>
          <label className="text-xs text-zinc-400 sm:col-span-2">Descrição<input required minLength={2} maxLength={240} value={description} onChange={e=>setDescription(e.target.value)} placeholder="Ex.: Patrocínio campanha de Dezembro" className="mt-2 w-full rounded-xl border border-white/10 bg-[#17171f] p-3 text-sm text-white"/></label>
          <label className="text-xs text-zinc-400">Valor (Kz)<input required type="number" min="0.01" step="0.01" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="50000" className="mt-2 w-full rounded-xl border border-white/10 bg-[#17171f] p-3 text-sm text-white"/></label>
          <label className="text-xs text-zinc-400">Estado<select value={status} onChange={e=>setStatus(e.target.value as "confirmed"|"pending")} className="mt-2 w-full rounded-xl border border-white/10 bg-[#17171f] p-3 text-sm text-white"><option value="confirmed">Confirmado</option><option value="pending">Pendente</option></select></label>
          <div className="flex gap-2 sm:col-span-2"><button disabled={saving} className="rounded-xl bg-[#c7f36b] px-5 py-3 text-xs font-black text-black disabled:opacity-60">{saving?<LoaderCircle size={16} className="animate-spin"/>:"GUARDAR MOVIMENTO"}</button><button type="button" onClick={()=>setShowForm(false)} className="rounded-xl border border-white/10 px-5 py-3 text-xs font-bold">Cancelar</button></div>
        </form>}
        <div className="mt-5 space-y-2">{d.recentEntries.length===0?<div className="rounded-2xl border border-dashed border-white/10 p-7 text-center"><CircleDollarSign className="mx-auto text-zinc-600" size={28}/><p className="mt-3 text-sm font-bold">Ainda não existem movimentos.</p><p className="mt-1 text-xs text-zinc-500">Quando a NOVARA PLAY começar a faturar, regista aqui as receitas e despesas reais.</p></div>:d.recentEntries.map(entry=><div key={entry.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-black/20 p-4"><div className="flex min-w-0 items-center gap-3"><div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${entry.type==="income"?"bg-lime-300/10 text-lime-300":"bg-rose-300/10 text-rose-300"}`}>{entry.type==="income"?<ArrowDownLeft size={18}/>:<ArrowUpRight size={18}/>}</div><div className="min-w-0"><p className="truncate text-sm font-bold">{entry.description}</p><p className="mt-1 text-[10px] text-zinc-500">{entry.category} · {date(entry.occurredAt)} · {entry.status==="pending"?"Pendente":"Confirmado"}</p></div></div><p className={`text-sm font-black tabular-nums ${entry.type==="income"?"text-lime-300":"text-rose-300"}`}>{entry.type==="income"?"+":"−"} {money(entry.amount)}</p></div>)}</div>
      </div>
      <aside className="space-y-4">
        <div className="rounded-3xl border border-lime-300/15 bg-lime-300/[.04] p-6"><Crown className="text-lime-300" size={25}/><h2 className="mt-4 text-lg font-black">Receita do fundador</h2><p className="mt-2 text-sm leading-6 text-zinc-400">O resultado operacional mostra receitas confirmadas menos despesas confirmadas. Ainda não inclui impostos, remuneração do fundador ou outros custos que não tenhas registado.</p><p className="mt-4 text-xs font-bold text-lime-200">Resultado não é automaticamente dinheiro disponível para levantamento.</p></div>
        <div className="rounded-3xl border border-white/10 bg-[#121218] p-6"><h2 className="font-black">Monetização</h2><div className="mt-4 space-y-3">{[["Patrocínios","Planeado"],["Publicidade","Planeado"],["Plano Premium","Planeado"],["Itens virtuais","Planeado"],["Pagamentos e prémios em Kz","Sujeito a validação legal"]].map(([label,state])=><div key={label} className="flex items-center justify-between gap-2 border-b border-white/5 pb-3 last:border-0 last:pb-0"><span className="text-xs text-zinc-300">{label}</span><span className="text-[9px] font-black uppercase text-zinc-500">{state}</span></div>)}</div></div>
        <div className="rounded-3xl border border-white/10 bg-[#121218] p-6"><h2 className="font-black">Próximos módulos</h2><p className="mt-2 text-xs leading-6 text-zinc-500">Gestão de campanhas, contratos de patrocínio, subscrições, catálogo de itens, histórico detalhado e relatórios exportáveis.</p></div>
      </aside>
    </section>
    <footer className="mt-8 flex items-center gap-2 border-t border-white/10 pt-5 text-[10px] text-zinc-600"><ShieldCheck size={14}/> Acesso privado do fundador. Os dados financeiros são registos internos e não são um sistema de facturação certificado.</footer>
  </div></main>;
}

function Metric({label,value,Icon,tone}:{label:string;value:string;Icon:typeof Wallet;tone:string}) {
  return <div className="rounded-2xl border border-white/10 bg-[#121218] p-5"><div className="flex items-center justify-between"><p className="text-xs text-zinc-500">{label}</p><Icon className={tone} size={18}/></div><p className="mt-4 break-words text-2xl font-black tabular-nums sm:text-3xl">{value}</p></div>;
}
function SmallMetric({label,value,note}:{label:string;value:string;note:string}) {
  return <div className="rounded-2xl border border-white/10 bg-[#101015] p-5"><p className="text-xs text-zinc-500">{label}</p><p className="mt-2 text-2xl font-black">{value}</p><p className="mt-2 text-[10px] leading-5 text-zinc-600">{note}</p></div>;
}
