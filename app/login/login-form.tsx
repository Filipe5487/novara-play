'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { loginAction, type AuthState } from '@/app/auth/actions'

const initialState: AuthState = {}

export default function LoginForm({ next = '/dashboard' }: { next?: string }) {
  const [state, action, pending] = useActionState(loginAction, initialState)

  return (
    <form action={action} className="mt-8 space-y-5">
      <input type="hidden" name="next" value={next} />
      <label className="block text-sm font-medium text-zinc-300">E-mail
        <input name="email" type="email" autoComplete="email" required className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-[#c7f36b]" placeholder="nome@email.com" />
      </label>
      <label className="block text-sm font-medium text-zinc-300">Palavra-passe
        <input name="password" type="password" autoComplete="current-password" required className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-[#c7f36b]" placeholder="A tua palavra-passe" />
      </label>
      {state.error && <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-200">{state.error}</p>}
      <button disabled={pending} className="w-full rounded-xl bg-[#c7f36b] px-5 py-3.5 font-black text-[#111] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60">
        {pending ? 'A entrar...' : 'Entrar na NOVARA PLAY'}
      </button>
      <p className="text-center text-sm text-zinc-500">Ainda não tens conta? <Link className="font-bold text-[#c7f36b] hover:underline" href="/register">Criar conta grátis</Link></p>
    </form>
  )
}
