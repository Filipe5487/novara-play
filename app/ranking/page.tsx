import Link from "next/link";
import { ArrowLeft, Trophy } from "lucide-react";

export default function RankingPage() {
  return <main className="min-h-screen bg-[#09090b] px-5 py-10 text-white"><div className="mx-auto max-w-4xl"><Link href="/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white"><ArrowLeft size={16}/> Início</Link><div className="mt-14 text-center"><Trophy className="mx-auto text-[#c7f36b]" size={38}/><p className="mt-5 text-xs font-black tracking-[.25em] text-[#c7f36b]">LEADERBOARD</p><h1 className="mt-3 text-4xl font-black">Ranking de jogadores</h1><p className="mt-4 text-zinc-400">O teu nome pode estar entre os melhores.</p></div><div className="mt-10 rounded-3xl border border-white/10 bg-[#121218] p-7 text-center"><p className="text-sm font-bold">Ainda não há classificações.</p><p className="mt-2 text-sm text-zinc-500">As posições serão apresentadas quando os jogos e os perfis estiverem ativos.</p></div></div></main>;
}