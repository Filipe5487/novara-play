import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { logoutAction } from '@/app/auth/actions'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name, username, xp, level')
    .eq('id', user.id)
    .maybeSingle()

  const displayName = profile?.display_name || user.email?.split('@')[0] || 'Jogador'

  return (
    <main className="min-h-screen bg-[#09090b] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <Link href="/" className="text-lg font-black tracking-tight">NOVARA <span className="text-[#c7f36b]">PLAY</span></Link>
          <form action={logoutAction}><button className="rounded-xl border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-white/30 hover:text-white">Terminar sessão</button></form>
        </header>
        <section className="py-12">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-[#c7f36b]">Área do jogador</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">Olá, {displayName}!</h1>
          <p className="mt-3 text-zinc-400">A tua jornada na NOVARA PLAY começa aqui.</p>
        </section>
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#121218] p-6"><p className="text-sm text-zinc-500">Nível</p><p className="mt-2 text-4xl font-black text-[#c7f36b]">{profile?.level ?? 1}</p></div>
          <div className="rounded-2xl border border-white/10 bg-[#121218] p-6"><p className="text-sm text-zinc-500">Experiência (XP)</p><p className="mt-2 text-4xl font-black">{profile?.xp ?? 0}</p></div>
          <div className="rounded-2xl border border-white/10 bg-[#121218] p-6"><p className="text-sm text-zinc-500">Nome de jogador</p><p className="mt-2 break-all text-xl font-black">{profile?.username ? `@${profile.username}` : 'Por definir'}</p></div>
        </section>
        <section className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-[#17171f] to-[#101014] p-7 sm:p-10">
          <h2 className="text-2xl font-black">Pronto para jogar?</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">Escolhe um desafio, ganha XP e melhora a tua posição. Nesta fase, todas as recompensas são virtuais.</p>
          <Link href="/games" className="mt-6 inline-flex rounded-xl bg-[#c7f36b] px-6 py-3 font-black text-[#111] transition hover:brightness-110">Explorar jogos <span className="ml-2">→</span></Link>
        </section>
      </div>
    </main>
  )
}
