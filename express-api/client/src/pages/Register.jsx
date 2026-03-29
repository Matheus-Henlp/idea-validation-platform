import { useState } from 'react'
import { api } from '../api'
import Card from '../components/Card'
import Label from '../components/Label'
import Input from '../components/Input'
import Button from '../components/Button'
import { Link } from 'react-router-dom'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setIsLoading(true)
    try {
      await api.register(email, password)
      setMessage('Conta criada com sucesso! Agora você pode entrar.')
      setEmail('')
      setPassword('')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-160px)] flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="mx-auto h-12 w-12 rounded-xl bg-indigo-600 flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/20">
          ✨
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight text-white">
          Crie sua conta
        </h2>
        <p className="mt-2 text-center text-sm text-zinc-400">
          Já possui uma conta?{' '}
          <Link to="/login" className="font-medium text-indigo-500 hover:text-indigo-400 transition-colors">
            Entre aqui
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="px-10 py-10">
          <form className="space-y-6" onSubmit={submit}>
            <div>
              <Label htmlFor="email">Endereço de e-mail</Label>
              <div className="mt-1">
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="voce@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password">Senha</Label>
              <div className="mt-1">
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <p className="mt-2 text-[10px] text-zinc-500 uppercase tracking-tight font-medium">Use pelo menos 8 caracteres</p>
            </div>

            {error && (
              <div className="rounded-md bg-red-500/10 border border-red-500/20 p-3">
                <p className="text-sm text-red-400 font-medium">⚠️ {error}</p>
              </div>
            )}

            {message && (
              <div className="rounded-md bg-emerald-500/10 border border-emerald-500/20 p-3">
                <p className="text-sm text-emerald-400 font-medium">✅ {message}</p>
              </div>
            )}

            <div>
              <Button type="submit" className="w-full py-3" disabled={isLoading}>
                {isLoading ? 'Criando conta...' : 'Criar conta'}
              </Button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-zinc-800"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-zinc-950 px-2 text-zinc-500 uppercase tracking-widest text-[10px] font-bold tracking-tighter">Privacidade Garantida</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
