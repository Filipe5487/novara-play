'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type AuthState = { error?: string; success?: string }

export async function loginAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')
  const requestedNext = String(formData.get('next') ?? '')
  const next = requestedNext.startsWith('/') && !requestedNext.startsWith('//') ? requestedNext : '/dashboard'

  if (!email || !password) return { error: 'Preenche o e-mail e a palavra-passe.' }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    return { error: error.message === 'Invalid login credentials'
      ? 'E-mail ou palavra-passe incorretos.'
      : 'Não foi possível iniciar sessão. Verifica os teus dados e tenta novamente.' }
  }

  redirect(next)
}

export async function registerAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const displayName = String(formData.get('display_name') ?? '').trim()
  const username = String(formData.get('username') ?? '').trim().toLowerCase()
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')
  const acceptedTerms = formData.get('accept_terms') === 'on'

  if (!acceptedTerms) return { error: 'Tens de aceitar os Termos de Utilização e a Política de Privacidade.' }
  if (displayName.length < 2) return { error: 'Indica o teu nome (pelo menos 2 caracteres).' }
  if (!/^[a-z0-9_]{3,20}$/.test(username)) return { error: 'O nome de jogador deve ter 3–20 caracteres: letras, números ou _.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Indica um e-mail válido.' }
  if (password.length < 8) return { error: 'A palavra-passe deve ter pelo menos 8 caracteres.' }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName, username },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}/auth/confirm`,
    },
  })

  if (error) {
    if (error.message.toLowerCase().includes('already registered')) {
      return { error: 'Este e-mail já tem uma conta. Experimenta iniciar sessão.' }
    }
    if (error.message.toLowerCase().includes('username')) {
      return { error: 'Este nome de jogador já está em utilização.' }
    }
    return { error: 'Não foi possível criar a conta. Confirma os dados e tenta novamente.' }
  }

  if (data.session) redirect('/dashboard')
  return { success: 'Conta criada! Verifica o teu e-mail e confirma o endereço para poderes iniciar sessão.' }
}

export async function logoutAction() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}
