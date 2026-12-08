import Link from "next/link";
import { ArrowLeft, Crown, Medal, Trophy, Zap } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

type LeaderboardPlayer = {
  player_position: number;
  player_name: string;
  username: string;
  xp: number;
  level: number;
  games_played: number;
};

export default async function RankingPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("novara_get_leaderboard");
  const players = (data ?? []) as LeaderboardPlayer[];

  return (
    <main className="min-h-screen bg-[#09090b] px-5 py-8 text-white sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white"><ArrowLeft size={16}/> Início</Link>
        <div className="mt-12 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-[#c7f36b]/20 bg-[#c7f36b]/10 text-[#c7f36b]"><Trophy size={30}/></div>
          <p className="mt-6 text-xs font-black tracking-[.25em] text-[#c7f36b]">NOVARA PLAY LEADERBOARD</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">Ranking global.</h1>
          <p className="mt-4 text-sm text-zinc-400">Os jogadores com mais XP ocupam o topo da classificação.</p>
        </div>

        {error ? (
          <div className="mt-10 rounded-3xl border border-rose-400/20 bg-rose-400/10 p-6 text-center text-sm text-rose-200">Não foi possível carregar o ranking neste momento.</div>
        ) : players.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-white/10 bg-[#121218] p-8 text-center">
            <Trophy className="mx-auto text-zinc-600" size={34}/>
            <h2 className="mt-5 text-lg font-black">O ranking está à tua espera.</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">Ainda não existem jogadores classificados. Cria a tua conta, joga e conquista o primeiro lugar.</p>
            <Link href="/register" className="mt-6 inline-flex rounded-xl bg-[#c7f36b] px-5 py-3 text-sm font-black text-black">CRIAR CONTA</Link>
          </div>
        ) : (
          <section className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#121218]">
            <div className="grid grid-cols-[54px_minmax(0,1fr)_70px_70px] gap-2 border-b border-white/10 bg-white/[.03] px-4 py-4 text-[9px] font-black tracking-wider text-zinc-500 sm:grid-cols-[70px_minmax(0,1fr)_100px_100px_100px] sm:px-6">
              <span>POS.</span><span>JOGADOR</span><span className="text-right">NÍVEL</span><span className="text-right">XP</span><span className="hidden text-right sm:block">PARTIDAS</span>
            </div>
            <div className="divide-y divide-white/5">
              {players.map((player) => (
                <div key={player.player_position} className="grid grid-cols-[54px_minmax(0,1fr)_70px_70px] items-center gap-2 px-4 py-4 sm:grid-cols-[70px_minmax(0,1fr)_100px_100px_100px] sm:px-6">
                  <div className={`grid h-9 w-9 place-items-center rounded-xl text-sm font-black ${player.player_position===1?"bg-[#c7f36b]/15 text-[#c7f36b]":player.player_position===2?"bg-zinc-300/10 text-zinc-300":player.player_position===3?"bg-orange-300/10 text-orange-300":"bg-white/5 text-zinc-500"}`}>
                    {player.player_position===1?<Crown size={17}/>:player.player_position<=3?<Medal size={17}/>:player.player_position}
                  </div>
                  <div className="min-w-0"><p className="truncate text-sm font-black">{player.player_name}</p><p className="truncate text-xs text-zinc-600">{player.username ? `@${player.username}` : "Jogador NOVARA"}</p></div>
                  <p className="text-right text-sm font-bold text-violet-200">{player.level}</p>
                  <p className="text-right text-sm font-black tabular-nums">{Number(player.xp).toLocaleString("pt-PT")}</p>
                  <p className="hidden text-right text-sm text-zinc-400 sm:block">{player.games_played}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-white/10 px-5 py-4 text-xs text-zinc-500"><Zap size={14} className="text-[#c7f36b]"/> Classificação ordenada por XP total acumulado.</div>
          </section>
        )}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/games" className="rounded-xl border border-white/10 px-6 py-3 text-center text-sm font-bold">IR PARA OS JOGOS</Link><Link href="/dashboard" className="rounded-xl bg-[#c7f36b] px-6 py-3 text-center text-sm font-black text-black">A MINHA CONTA</Link></div>
        <p className="mt-8 text-center text-xs text-zinc-600">XP e pontos são virtuais e não têm valor monetário.</p>
      </div>
    </main>
  );
}
