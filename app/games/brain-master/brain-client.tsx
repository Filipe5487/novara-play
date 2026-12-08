"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Brain, Clock3, Crown, LoaderCircle, RotateCcw, Sparkles, Zap } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type BrainStart = { sessionId: string; index: number; total: number; timeLimit: number; prompt: string };
type BrainResult = {
  completed: boolean; index?: number; total: number; wasCorrect: boolean;
  correctAnswer: string; hint?: string; timeLimit?: number; prompt?: string;
  correct?: number; score?: number; xpEarned?: number; pointsEarned?: number;
  totalXp?: number; level?: number;
};

export default function BrainMasterClient() {
  const [sessionId,setSessionId] = useState("");
  const [prompt,setPrompt] = useState("");
  const [index,setIndex] = useState(1);
  const [timeLeft,setTimeLeft] = useState(15);
  const [answer,setAnswer] = useState("");
  const [loading,setLoading] = useState(false);
  const [submitting,setSubmitting] = useState(false);
  const [error,setError] = useState("");
  const [feedback,setFeedback] = useState<BrainResult|null>(null);
  const [result,setResult] = useState<BrainResult|null>(null);

  const startGame = async () => {
    setLoading(true); setError("");
    const supabase = createClient();
    const {data,error:rpcError} = await supabase.rpc("novara_start_brain_master");
    setLoading(false);
    if (rpcError || !data) { setError(rpcError?.message || "Não foi possível iniciar o desafio."); return; }
    const game = data as unknown as BrainStart;
    setSessionId(game.sessionId); setPrompt(game.prompt); setIndex(game.index);
    setTimeLeft(game.timeLimit); setAnswer(""); setFeedback(null); setResult(null);
  };

  const submitAnswer = useCallback(async (value: string) => {
    if (!sessionId || submitting || feedback || result) return;
    setSubmitting(true); setError("");
    const supabase = createClient();
    const {data,error:rpcError} = await supabase.rpc("novara_submit_brain_answer",{
      p_session_id:sessionId,p_answer:value.trim()
    });
    setSubmitting(false);
    if (rpcError || !data) { setError(rpcError?.message || "Não foi possível validar a resposta."); return; }
    setFeedback(data as unknown as BrainResult);
  },[sessionId,submitting,feedback,result]);

  useEffect(() => {
    if (!sessionId || feedback || result || submitting || timeLeft <= 0) return;
    const timer = window.setTimeout(() => setTimeLeft(v=>v-1),1000);
    return () => window.clearTimeout(timer);
  },[sessionId,feedback,result,submitting,timeLeft]);

  useEffect(() => {
    if (sessionId && timeLeft===0 && !feedback && !result && !submitting) void submitAnswer("");
  },[sessionId,timeLeft,feedback,result,submitting,submitAnswer]);

  const continueGame = () => {
    if (!feedback) return;
    if (feedback.completed) { setResult(feedback); setFeedback(null); return; }
    setPrompt(feedback.prompt || ""); setIndex(feedback.index || index+1);
    setTimeLeft(feedback.timeLimit || 15); setAnswer(""); setFeedback(null);
  };

  return (
    <main className="min-h-screen bg-[#09090b] px-4 py-7 text-white sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <Link href="/games" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white"><ArrowLeft size={16}/> GAME CENTER</Link>
        <div className="mt-8 flex items-center justify-between gap-4">
          <div><p className="text-[10px] font-black tracking-[.3em] text-lime-300">NOVARA PLAY ORIGINAL</p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">BRAIN MASTER<span className="text-lime-300">.</span></h1>
            <p className="mt-2 text-sm text-zinc-400">Observa. Descobre o padrão. Resolve.</p></div>
          <div className="hidden h-16 w-16 place-items-center rounded-2xl border border-lime-300/20 bg-lime-300/10 text-lime-200 sm:grid"><Brain size={30}/></div>
        </div>
        {error && <p role="alert" className="mt-5 rounded-xl border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200">{error}</p>}

        {!sessionId && !result && (
          <section className="mt-9 rounded-[2rem] border border-white/10 bg-[#121218] p-6 sm:p-10">
            <div className="flex flex-wrap gap-2 text-xs font-bold"><span className="rounded-full bg-lime-300/10 px-3 py-1.5 text-lime-200">Lógica e padrões</span><span className="rounded-full bg-violet-300/10 px-3 py-1.5 text-violet-200">10 rondas</span><span className="rounded-full bg-cyan-300/10 px-3 py-1.5 text-cyan-200">15 segundos</span></div>
            <h2 className="mt-8 text-3xl font-black sm:text-4xl">A tua mente consegue descobrir?</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">Analisa sequências numéricas, identifica a regra escondida e escreve o próximo número. Cada ronda tem uma resposta e um tempo limite.</p>
            <div className="mt-8 grid grid-cols-3 gap-3">{[["10","RONDAS"],["15s","POR RESPOSTA"],["+4","XP POR ACERTO"]].map(([v,l])=><div key={l} className="rounded-2xl border border-white/5 bg-black/20 p-4"><p className="text-2xl font-black">{v}</p><p className="mt-1 text-[9px] font-black tracking-wider text-zinc-500">{l}</p></div>)}</div>
            <button onClick={startGame} disabled={loading} className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#c7f36b] px-6 py-4 text-sm font-black text-black disabled:opacity-60 sm:w-auto">{loading?<><LoaderCircle size={18} className="animate-spin"/> A preparar...</>:<>COMEÇAR DESAFIO <ArrowRight size={18}/></>}</button>
            <p className="mt-4 text-xs text-zinc-600">XP e pontos são virtuais, sem valor monetário nesta versão.</p>
          </section>
        )}

        {sessionId && !result && (
          <section className="mt-8">
            <div className="mb-4 flex items-center justify-between"><span className="text-xs font-bold text-zinc-500">RONDA <strong className="text-white">{index}</strong> / 10</span>
              <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-black ${timeLeft<=4?"border-rose-400/30 bg-rose-400/10 text-rose-300":"border-white/10 bg-white/5"}`}><Clock3 size={15}/> 00:{String(timeLeft).padStart(2,"0")}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-violet-300 to-lime-300 transition-all" style={{width:`${index*10}%`}}/></div>
            <div className="mt-6 rounded-[2rem] border border-white/10 bg-[#121218] p-6 text-center sm:p-10">
              <p className="text-[10px] font-black tracking-[.25em] text-zinc-500">QUAL É O PRÓXIMO NÚMERO?</p>
              <h2 className="mt-8 break-words text-3xl font-black tracking-tight sm:text-5xl">{prompt}</h2>
              <form className="mx-auto mt-9 flex max-w-md gap-2" onSubmit={e=>{e.preventDefault();void submitAnswer(answer);}}>
                <input autoFocus inputMode="numeric" type="number" value={answer} onChange={e=>setAnswer(e.target.value)} disabled={submitting||!!feedback} placeholder="A tua resposta" className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-center text-xl font-black outline-none focus:border-lime-300"/>
                <button disabled={submitting||!!feedback||answer.trim()===""} className="rounded-2xl bg-[#c7f36b] px-5 font-black text-black disabled:opacity-50">{submitting?<LoaderCircle className="animate-spin"/>:<ArrowRight/>}</button>
              </form>
              {feedback && <div className={`mt-7 rounded-2xl border p-4 text-left ${feedback.wasCorrect?"border-lime-300/20 bg-lime-300/10":"border-rose-300/20 bg-rose-300/10"}`}>
                <p className="font-black">{feedback.wasCorrect?"Excelente! Descobriste o padrão.":"Não foi desta. Continua a treinar!"}</p>
                <p className="mt-2 text-sm text-zinc-300">Resposta correcta: <strong className="text-white">{feedback.correctAnswer}</strong></p>
                {feedback.hint && <p className="mt-2 text-sm text-zinc-400">Dica: {feedback.hint}</p>}
                <button onClick={continueGame} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-black text-black">{feedback.completed?"VER RESULTADO":"PRÓXIMA RONDA"} <ArrowRight size={15}/></button>
              </div>}
            </div>
            <p className="mt-4 text-center text-xs text-zinc-600">As respostas são guardadas e validadas no servidor.</p>
          </section>
        )}

        {result && <section className="mt-9 rounded-[2rem] border border-lime-300/20 bg-[#121218] p-6 text-center sm:p-10">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-lime-300/10 text-lime-200"><Crown size={38}/></div>
          <p className="mt-6 text-xs font-black tracking-[.25em] text-lime-200">DESAFIO CONCLUÍDO</p>
          <h2 className="mt-3 text-5xl font-black">{result.correct??0}<span className="text-zinc-600">/10</span></h2>
          <p className="mt-2 text-sm text-zinc-400">Respostas certas</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">{[{label:"PONTOS",value:result.score??0,Icon:Zap},{label:"XP GANHO",value:`+${result.xpEarned??0}`,Icon:Sparkles},{label:"PONTOS VIRTUAIS",value:`+${result.pointsEarned??0}`,Icon:Crown},{label:"NÍVEL",value:result.level??1,Icon:Crown}].map(({label,value,Icon})=><div key={label} className="rounded-2xl border border-white/5 bg-black/20 p-4"><Icon className="mx-auto text-lime-200" size={18}/><p className="mt-3 text-xl font-black">{value}</p><p className="mt-1 text-[9px] font-black text-zinc-500">{label}</p></div>)}</div>
          <p className="mt-6 text-sm text-zinc-400">XP total: <strong className="text-white">{result.totalXp??0}</strong> · Nível <strong className="text-white">{result.level??1}</strong></p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><button onClick={startGame} disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c7f36b] px-6 py-4 text-sm font-black text-black"><RotateCcw size={17}/> JOGAR NOVAMENTE</button><Link href="/ranking" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold">VER RANKING <ArrowRight size={17}/></Link></div>
          <p className="mt-5 text-xs text-zinc-600">Os pontos são virtuais e não representam dinheiro ou prémios em Kz.</p>
        </section>}
      </div>
    </main>
  );
}
