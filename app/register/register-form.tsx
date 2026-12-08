'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { registerAction, type AuthState } from '@/app/auth/actions'

const initialState: AuthState = {}

export default function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, initialState)

  return (
    <form action={action} className="mt-8 space-y-4">
      <label className="block text-sm font-medium text-zinc-300">Nome completo
        <input name="display_name" type="text" autoComplete="name" minLength={2} maxLength={60} required className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#c7f36b]" placeholder="Como te chamas?" />
      </label>
      <label className="block text-sm font-medium text-zinc-300">Nome de jogador
        <input name="username" type="text" autoComplete="username" minLength={3} maxLength={20} pattern="[A-Za-z0-9_]+" required className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#c7f36b]" placeholder="ex.: jogador_01" />
        <span className="mt-1 block text-xs text-zinc-500">3–20 caracteres: letras, números ou _.</span>
      </label>
      <label className="block text-sm font-medium text-zinc-300">E-mail
        <input name="email" type="email" autoComplete="email" required className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#c7f36b]" placeholder="nome@email.com" />
      </label>
      <label className="block text-sm font-medium text-zinc-300">Palavra-passe
        <input name="password" type="password" autoComplete="new-password" minLength={8} required className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#c7f36b]" placeholder="Mínimo de 8 caracteres" />
      </label>
      <label className="flex items-start gap-3 text-xs leading-5 text-zinc-400"><input name="accept_terms" type="checkbox" required className="mt-1 accent-[#c7f36b]" /><span>Li e aceito os <Link href="/termos" className="font-bold text-[#c7f36b] hover:underline">Termos de Utilização</Link> e a <Link href="/privacidade" className="font-bold text-[#c7f36b] hover:underline">Política de Privacidade</Link>.</span></label>
      {state.error && <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-200">{state.error}</p>}
      {state.success && <p role="status" className="rounded-xl border border-[#c7f36b]/20 bg-[#c7f36b]/10 p-3 text-sm text-[#d9f99d]">{state.success}</p>}
      <button disabled={pending} className="w-full rounded-xl bg-[#c7f36b] px-5 py-3.5 font-black text-[#111] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60">
        {pending ? 'A criar conta...' : 'Criar conta grátis'}
      </button>
      <p className="text-center text-xs leading-5 text-zinc-500">Ao criar conta, aceitas utilizar a NOVARA PLAY de forma responsável. A plataforma começa com pontos virtuais, sem depósitos ou apostas em dinheiro.</p>
      <p className="text-center text-sm text-zinc-500">Já tens conta? <Link className="font-bold text-[#c7f36b] hover:underline" href="/login">Iniciar sessão</Link></p>
    </form>
  )
}
