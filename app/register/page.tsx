import Link from 'next/link'
import RegisterForm from './register-form'

export default function RegisterPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#09090b] px-5 py-12 text-white">
      <div className="play-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="glow relative w-full max-w-md rounded-3xl border border-white/10 bg-[#121218]/95 p-7 sm:p-9">
        <Link href="/" className="text-sm text-zinc-500 transition hover:text-white">← Voltar ao início</Link>
        <div className="mt-8 inline-flex rounded-xl bg-[#c7f36b]/10 px-3 py-2 text-xs font-black tracking-[.2em] text-[#c7f36b]">NOVARA PLAY</div>
        <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">Entra para o jogo.</h1>
        <p className="mt-2 text-sm text-zinc-400">Cria gratuitamente o teu perfil de jogador.</p>
        <RegisterForm />
      </div>
    </main>
  )
}
