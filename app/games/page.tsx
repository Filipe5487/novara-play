import Link from "next/link";
import { ArrowLeft, ArrowRight, Brain, Timer, Puzzle } from "lucide-react";

const games = [
  { slug: "quiz-master", title: "QUIZ MASTER", type: "CONHECIMENTO", text: "Testa os teus conhecimentos em perguntas de cultura geral.", Icon: Brain, color: "text-violet-300", bg: "bg-violet-400/10" },
  { slug: "speed-challenge", title: "SPEED CHALLENGE", type: "VELOCIDADE", text: "Responde a desafios rápidos antes que o tempo termine.", Icon: Timer, color: "text-cyan-300", bg: "bg-cyan-400/10" },
  { slug: "brain-master", title: "BRAIN MASTER", type: "RACIOCÍNIO", text: "Resolve problemas, padrões e quebra-cabeças.", Icon: Puzzle, color: "text-lime-300", bg: "bg-lime-400/10" },
];

export default function GamesPage() {
  return <main className="min-h-screen bg-[#09090b] px-5 py-8 text-white sm:py-12"><div className="mx-auto max-w-6xl"><Link href="/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white"><ArrowLeft size={16}/> Voltar ao início</Link><div className="mt-12"><p className="text-xs font-black tracking-[.25em] text-[#c7f36b]">GAME CENTER</p><h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Escolhe o teu jogo.</h1><p className="mt-4 max-w-xl text-zinc-400">Entra, desafia as tuas capacidades e acumula experiência a cada partida.</p></div><div className="mt-10 grid gap-4 md:grid-cols-3">{games.map(({slug,title,type,text,Icon,color,bg})=><Link key={slug} href={`/games/${slug}`} className="group rounded-3xl border border-white/10 bg-[#121218] p-6 transition hover:-translate-y-1 hover:border-white/20"><div className={`grid h-14 w-14 place-items-center rounded-2xl ${bg} ${color}`}><Icon size={27}/></div><p className="mt-8 text-[10px] font-black tracking-[.2em] text-zinc-500">{type}</p><h2 className="mt-2 text-xl font-black">{title}</h2><p className="mt-3 min-h-12 text-sm leading-6 text-zinc-400">{text}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#c7f36b]">Ver jogo <ArrowRight size={16}/></span></Link>)}</div></div></main>;
}