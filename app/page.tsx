import Link from "next/link";
import { ArrowRight, Gamepad2, Trophy, Zap, Brain, Timer, Puzzle, Sparkles } from "lucide-react";

const games = [
  { title: "QUIZ MASTER", category: "CONHECIMENTO", description: "Testa o que sabes. Responde rápido e conquista pontos.", icon: Brain, color: "from-violet-500/25 to-fuchsia-500/5", tag: "POPULAR", href: "/games/quiz-master" },
  { title: "SPEED CHALLENGE", category: "VELOCIDADE", description: "Pensa depressa. Cada segundo conta para a vitória.", icon: Timer, color: "from-cyan-400/20 to-blue-500/5", tag: "NOVO", href: "/games/speed-challenge" },
  { title: "BRAIN MASTER", category: "RACIOCÍNIO", description: "Resolve desafios e põe a tua mente à prova.", icon: Puzzle, color: "from-lime-400/20 to-emerald-500/5", tag: "DESAFIO", href: "/games/brain-master" },
];

function Brand() {
  return <Link href="/" className="flex items-center gap-2.5 font-black tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#c7f36b] text-lg text-black">N</span><span className="text-lg">NOVARA <span className="text-[#c7f36b]">PLAY</span></span></Link>;
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#09090b] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[720px] play-grid" />
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
        <Brand />
        <nav className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <a className="transition hover:text-white" href="#jogos">Jogos</a>
          <a className="transition hover:text-white" href="#como-funciona">Como funciona</a>
          <Link className="transition hover:text-white" href="/ranking">Ranking</Link>
          <Link className="transition hover:text-white" href="/parcerias">Parcerias</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden rounded-full px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:text-white sm:block">Entrar</Link>
          <Link href="/register" className="rounded-full bg-[#c7f36b] px-5 py-2.5 text-sm font-extrabold text-black transition hover:scale-[1.03]">Jogar grátis <ArrowRight className="ml-1 inline" size={15}/></Link>
        </div>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-32 lg:pt-24">
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold tracking-wide text-zinc-300"><Sparkles size={14} className="text-[#c7f36b]"/> A NOVA FORMA DE JOGAR E EVOLUIR</div>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-[-.055em] sm:text-6xl lg:text-[76px]">O teu talento<br/> merece <span className="text-[#c7f36b]">o palco.</span></h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">Entra no jogo, supera desafios e prova do que és capaz. Compete por habilidade, ganha XP e sobe no ranking.</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/games" className="rounded-full bg-[#c7f36b] px-7 py-4 text-sm font-black text-black shadow-[0_10px_45px_rgba(199,243,107,.14)] transition hover:-translate-y-1">Explorar jogos <ArrowRight className="ml-2 inline" size={17}/></Link>
            <a href="#como-funciona" className="rounded-full border border-white/10 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/5">Como funciona</a>
          </div>
          <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-7">
            <div><p className="text-2xl font-black">100%</p><p className="mt-1 text-xs text-zinc-500">Diversão e habilidade</p></div>
            <div><p className="text-2xl font-black">GRÁTIS</p><p className="mt-1 text-xs text-zinc-500">Começa sem pagar</p></div>
            <div><p className="text-2xl font-black">XP +</p><p className="mt-1 text-xs text-zinc-500">Evolui a cada desafio</p></div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 blur-[100px]"/>
          <div className="glow relative rotate-2 rounded-[2rem] border border-white/10 bg-[#121218] p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 px-2 pb-4"><div><p className="text-xs font-bold tracking-[.2em] text-zinc-500">PLAYER DASHBOARD</p><p className="mt-1 text-lg font-black">A tua próxima conquista</p></div><span className="rounded-full bg-[#c7f36b]/10 px-3 py-1.5 text-xs font-bold text-[#c7f36b]">● ONLINE</span></div>
            <div className="my-5 rounded-2xl bg-gradient-to-br from-violet-500/25 via-[#171522] to-[#111116] p-5">
              <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-widest text-zinc-400">NÍVEL 01</span><Trophy className="text-[#c7f36b]" size={22}/></div>
              <div className="mt-8 flex items-end justify-between"><div><p className="text-4xl font-black">250 <span className="text-base text-zinc-400">XP</span></p><p className="mt-1 text-xs text-zinc-400">Continua a jogar para evoluir</p></div><span className="text-sm font-bold text-[#c7f36b]">25%</span></div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full w-1/4 rounded-full bg-[#c7f36b]"/></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/8 bg-white/[.03] p-4"><Zap className="text-[#c7f36b]" size={19}/><p className="mt-3 text-xl font-black">12</p><p className="text-xs text-zinc-500">Desafios concluídos</p></div>
              <div className="rounded-2xl border border-white/8 bg-white/[.03] p-4"><Trophy className="text-violet-300" size={19}/><p className="mt-3 text-xl font-black">#08</p><p className="text-xs text-zinc-500">Posição no ranking</p></div>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/8 bg-white/[.03] p-4"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#c7f36b]/10 text-[#c7f36b]"><Gamepad2 size={20}/></span><div><p className="text-sm font-bold">Desafio diário</p><p className="text-xs text-zinc-500">Uma nova oportunidade espera por ti</p></div></div><ArrowRight className="text-zinc-500" size={18}/></div>
          </div>
          <div className="absolute -bottom-7 -left-5 hidden rounded-2xl border border-white/10 bg-[#17171f] p-4 shadow-xl sm:block"><p className="text-[10px] font-bold tracking-widest text-zinc-500">CONQUISTA DESBLOQUEADA</p><p className="mt-1 text-sm font-extrabold text-[#c7f36b]">⚡ Mente rápida +50 XP</p></div>
        </div>
      </section>

      <section id="jogos" className="relative border-y border-white/8 bg-[#0d0d12] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-black tracking-[.25em] text-[#c7f36b]">GAME CENTER</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Escolhe o teu desafio.</h2><p className="mt-3 text-sm text-zinc-500">Cada jogo é uma nova oportunidade para evoluir.</p></div><Link href="/games" className="text-sm font-bold text-[#c7f36b] hover:text-white">Ver todos os jogos <ArrowRight className="ml-1 inline" size={15}/></Link></div>
          <div className="grid gap-4 md:grid-cols-3">{games.map((game) => { const Icon = game.icon; return <Link key={game.title} href={game.href} className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${game.color} p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20`}><div className="flex items-start justify-between"><span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[10px] font-black tracking-widest text-zinc-300">{game.tag}</span><Icon className="text-white/80 transition group-hover:scale-110" size={25}/></div><p className="mt-12 text-[10px] font-black tracking-[.2em] text-zinc-500">{game.category}</p><h3 className="mt-2 text-xl font-black">{game.title}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-zinc-400">{game.description}</p><span className="mt-6 inline-flex items-center text-sm font-bold text-white">Jogar agora <ArrowRight className="ml-2 transition group-hover:translate-x-1" size={16}/></span></Link>; })}</div>
        </div>
      </section>

      <section id="como-funciona" className="mx-auto max-w-7xl px-5 py-20 lg:px-8"><div className="mx-auto max-w-2xl text-center"><p className="text-xs font-black tracking-[.25em] text-[#c7f36b]">SIMPLES ASSIM</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">Joga. Evolui. Conquista.</h2><p className="mt-4 text-sm leading-7 text-zinc-400">O teu progresso acompanha a tua dedicação. Não precisas de pagar para começar.</p></div><div className="mt-12 grid gap-8 md:grid-cols-3">{[{n:"01",t:"Escolhe um jogo",d:"Encontra o desafio que combina com as tuas capacidades."},{n:"02",t:"Supera desafios",d:"Joga com inteligência, melhora os teus resultados e acumula XP."},{n:"03",t:"Sobe no ranking",d:"Acompanha a tua evolução e disputa um lugar entre os melhores."}].map(x=><div key={x.n} className="border-t border-white/10 pt-5"><p className="text-sm font-black text-[#c7f36b]">{x.n}</p><h3 className="mt-4 text-xl font-extrabold">{x.t}</h3><p className="mt-2 text-sm leading-7 text-zinc-500">{x.d}</p></div>)}</div></section>

      <footer className="border-t border-white/8 bg-[#0d0d12]"><div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8"><div><Brand/><p className="mt-2 text-xs text-zinc-600">Um produto da NOVARA ANGOLA.</p></div><p className="text-xs text-zinc-600">© {new Date().getFullYear()} NOVARA PLAY. Todos os direitos reservados.</p><div className="flex flex-wrap gap-4"><div className="flex flex-wrap gap-4"><Link href="/parcerias" className="text-xs font-semibold text-zinc-400 hover:text-[#c7f36b]">Parcerias</Link><Link href="/termos" className="text-xs font-semibold text-zinc-400 hover:text-[#c7f36b]">Termos</Link><Link href="/privacidade" className="text-xs font-semibold text-zinc-400 hover:text-[#c7f36b]">Privacidade</Link></div><p className="text-xs font-semibold tracking-widest text-zinc-500">JOGA. EVOLUI. CONQUISTA.</p></div></div></footer>
    </main>
  );
}