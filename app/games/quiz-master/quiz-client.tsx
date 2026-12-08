"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Crown, LoaderCircle, RotateCcw, Sparkles, XCircle, Zap } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Option = { id: string; text: string };
type Question = { id: string; prompt: string; options: Option[]; category: string; difficulty: string };
type StartResponse = { sessionId: string; index: number; total: number; timeLimit: number; question: Question };
type SubmitResponse = {
  completed: boolean;
  index?: number;
  total: number;
  wasCorrect: boolean;
  correctOption: string;
  explanation: string;
  timeLimit?: number;
  question?: Question;
  correct?: number;
  score?: number;
  xpEarned?: number;
  pointsEarned?: number;
  totalXp?: number;
  level?: number;
};

export default function QuizMasterClient() {
  const [sessionId, setSessionId] = useState("");
  const [question, setQuestion] = useState<Question | null>(null);
  const [index, setIndex] = useState(1);
  const [timeLeft, setTimeLeft] = useState(25);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState<SubmitResponse | null>(null);
  const [result, setResult] = useState<SubmitResponse | null>(null);

  const startGame = async () => {
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { data, error: rpcError } = await supabase.rpc("novara_start_quiz");
    setLoading(false);
    if (rpcError || !data) {
      setError(rpcError?.message || "Não foi possível iniciar a partida. Tenta novamente.");
      return;
    }
    const game = data as unknown as StartResponse;
    setSessionId(game.sessionId);
    setQuestion(game.question);
    setIndex(game.index);
    setTimeLeft(game.timeLimit);
    setFeedback(null);
    setResult(null);
  };

  const submitAnswer = useCallback(async (answer: string) => {
    if (!sessionId || !question || isSubmitting || feedback || result) return;
    setIsSubmitting(true);
    setError("");
    const supabase = createClient();
    const { data, error: rpcError } = await supabase.rpc("novara_submit_quiz_answer", {
      p_session_id: sessionId,
      p_question_id: question.id,
      p_answer: answer,
    });
    setIsSubmitting(false);
    if (rpcError || !data) {
      setError(rpcError?.message || "Não foi possível registar a resposta.");
      return;
    }
    setFeedback(data as unknown as SubmitResponse);
  }, [sessionId, question, isSubmitting, feedback, result]);

  useEffect(() => {
    if (!question || feedback || result || isSubmitting || timeLeft <= 0) return;
    const timer = window.setTimeout(() => setTimeLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [question, feedback, result, isSubmitting, timeLeft]);

  useEffect(() => {
    if (question && timeLeft === 0 && !feedback && !result && !isSubmitting) {
      void submitAnswer("");
    }
  }, [question, timeLeft, feedback, result, isSubmitting, submitAnswer]);

  const continueGame = () => {
    if (!feedback) return;
    if (feedback.completed) {
      setResult(feedback);
      setFeedback(null);
      setQuestion(null);
      return;
    }
    if (feedback.question) {
      setQuestion(feedback.question);
      setIndex(feedback.index ?? index + 1);
      setTimeLeft(feedback.timeLimit ?? 25);
      setFeedback(null);
    }
  };

  const optionLetter = (id: string) => id.toUpperCase();

  return (
    <main className="min-h-screen bg-[#09090b] px-4 py-6 text-white sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <Link href="/games" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-white">
          <ArrowLeft size={16} /> GAME CENTER
        </Link>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-black tracking-[.3em] text-violet-300">NOVARA PLAY ORIGINAL</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">QUIZ MASTER<span className="text-violet-300">.</span></h1>
            <p className="mt-2 text-sm text-zinc-400">10 perguntas. 25 segundos por resposta. Mostra o que sabes.</p>
          </div>
          <div className="hidden h-16 w-16 shrink-0 place-items-center rounded-2xl border border-violet-300/20 bg-violet-300/10 text-violet-200 sm:grid">
            <Sparkles size={30} />
          </div>
        </div>

        {error && <div role="alert" className="mt-6 rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">{error}</div>}

        {!question && !result && (
          <section className="mt-9 overflow-hidden rounded-[2rem] border border-white/10 bg-[#121218] p-6 sm:p-10">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-violet-300/10 px-3 py-1 text-xs font-bold text-violet-200">Cultura geral</span>
              <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-200">10 rondas</span>
              <span className="rounded-full bg-lime-300/10 px-3 py-1 text-xs font-bold text-lime-200">XP por desempenho</span>
            </div>
            <h2 className="mt-8 max-w-xl text-3xl font-black leading-tight sm:text-4xl">A tua mente é a tua melhor ferramenta.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">Responde a 10 perguntas escolhidas aleatoriamente. Cada resposta correcta vale 10 pontos e contribui para a tua evolução. As respostas são validadas de forma segura pelo servidor.</p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[["10","PERGUNTAS"],["25s","POR RESPOSTA"],["100","XP = 1 NÍVEL"]].map(([value,label]) => (
                <div key={label} className="rounded-2xl border border-white/5 bg-black/20 p-3 sm:p-4">
                  <p className="text-xl font-black text-white sm:text-2xl">{value}</p>
                  <p className="mt-1 text-[9px] font-black tracking-wider text-zinc-500 sm:text-[10px]">{label}</p>
                </div>
              ))}
            </div>
            <button onClick={startGame} disabled={loading} className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[#c7f36b] px-6 py-4 text-sm font-black text-black transition hover:bg-[#d5ff85] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
              {loading ? <><LoaderCircle size={18} className="animate-spin" /> A preparar...</> : <>COMEÇAR PARTIDA <ArrowRight size={18} /></>}
            </button>
            <p className="mt-4 text-xs text-zinc-600">Pontos e XP são virtuais e não têm valor monetário nesta versão.</p>
          </section>
        )}

        {question && !result && (
          <section className="mt-8">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-zinc-500">PERGUNTA <strong className="text-white">{index}</strong> / 10</span>
              <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-black tabular-nums ${timeLeft <= 7 ? "border-rose-400/30 bg-rose-400/10 text-rose-300" : "border-white/10 bg-white/5 text-white"}`}>
                <Clock3 size={15} /> 00:{String(timeLeft).padStart(2,"0")}
              </div>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300 transition-all" style={{ width: `${(index / 10) * 100}%` }} />
            </div>

            <div className="mt-6 rounded-[2rem] border border-white/10 bg-[#121218] p-5 sm:p-9">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-violet-300/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-violet-200">{question.category}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-600">{question.difficulty === "facil" ? "Fácil" : question.difficulty === "dificil" ? "Difícil" : "Normal"}</span>
              </div>
              <h2 className="mt-7 text-2xl font-black leading-snug sm:text-3xl">{question.prompt}</h2>
              <div className="mt-7 grid gap-3">
                {question.options.map((option) => (
                  <button key={option.id} onClick={() => void submitAnswer(option.id)} disabled={isSubmitting || !!feedback} className="group flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-black/20 p-4 text-left transition hover:border-violet-300/50 hover:bg-violet-300/5 disabled:cursor-not-allowed disabled:opacity-60">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/5 text-sm font-black text-zinc-400 transition group-hover:bg-violet-300 group-hover:text-black">{optionLetter(option.id)}</span>
                    <span className="text-sm font-semibold text-zinc-200 sm:text-base">{option.text}</span>
                    {isSubmitting && <LoaderCircle size={17} className="ml-auto animate-spin text-violet-300" />}
                  </button>
                ))}
              </div>

              {feedback && (
                <div className={`mt-6 rounded-2xl border p-4 ${feedback.wasCorrect ? "border-lime-300/20 bg-lime-300/10" : "border-rose-300/20 bg-rose-300/10"}`}>
                  <div className="flex items-center gap-2 font-black">
                    {feedback.wasCorrect ? <CheckCircle2 className="text-lime-300" size={19}/> : <XCircle className="text-rose-300" size={19}/>}
                    {feedback.wasCorrect ? "Resposta correcta!" : "Não foi desta vez."}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">{feedback.explanation}</p>
                  {feedback.completed ? (
                    <p className="mt-3 text-xs font-bold text-lime-200">Terminaste as 10 perguntas. Vamos ver o teu resultado.</p>
                  ) : (
                    <button onClick={continueGame} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-black text-black">PRÓXIMA PERGUNTA <ArrowRight size={15}/></button>
                  )}
                  {feedback.completed && <button onClick={continueGame} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-black text-black">VER RESULTADO <ArrowRight size={15}/></button>}
                </div>
              )}
            </div>
            <p className="mt-4 text-center text-xs text-zinc-600">A resposta é validada no servidor. Não feches a página durante a partida.</p>
          </section>
        )}

        {result && (
          <section className="mt-9 overflow-hidden rounded-[2rem] border border-violet-300/20 bg-[#121218] p-6 text-center sm:p-10">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-violet-300/10 text-violet-200"><Crown size={38}/></div>
            <p className="mt-6 text-xs font-black tracking-[.25em] text-violet-200">PARTIDA CONCLUÍDA</p>
            <h2 className="mt-3 text-4xl font-black sm:text-5xl">{result.correct ?? 0}<span className="text-zinc-600">/10</span></h2>
            <p className="mt-2 text-sm text-zinc-400">Respostas correctas</p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "PONTUAÇÃO", value: result.score ?? 0, icon: Zap },
                { label: "XP GANHO", value: `+${result.xpEarned ?? 0}`, icon: Sparkles },
                { label: "PONTOS", value: `+${result.pointsEarned ?? 0}`, icon: Crown },
                { label: "NÍVEL", value: result.level ?? 1, icon: Crown },
              ].map(({label,value,icon:Icon}) => <div key={label} className="rounded-2xl border border-white/5 bg-black/20 p-4"><Icon className="mx-auto text-violet-200" size={18}/><p className="mt-3 text-xl font-black">{value}</p><p className="mt-1 text-[9px] font-black tracking-wider text-zinc-500">{label}</p></div>)}
            </div>
            <p className="mt-6 text-sm text-zinc-400">XP total: <strong className="text-white">{result.totalXp ?? 0}</strong> · Nível <strong className="text-white">{result.level ?? 1}</strong></p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button onClick={startGame} disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c7f36b] px-6 py-4 text-sm font-black text-black disabled:opacity-60"><RotateCcw size={17}/> JOGAR NOVAMENTE</button>
              <Link href="/games" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white">OUTROS JOGOS <ArrowRight size={17}/></Link>
            </div>
            <p className="mt-5 text-xs text-zinc-600">Os pontos são virtuais e não representam dinheiro ou prémios em Kz.</p>
          </section>
        )}
      </div>
    </main>
  );
}
