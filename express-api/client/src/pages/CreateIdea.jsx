import { useState } from 'react'
import { api } from '../api'
import Card from '../components/Card'
import Label from '../components/Label'
import Input from '../components/Input'
import Textarea from '../components/Textarea'
import Button from '../components/Button'
import { useNavigate } from 'react-router-dom'

export default function CreateIdea() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      const idea = await api.ideas.create(title, description)
      navigate(`/ideas/${idea._id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <button 
          onClick={() => navigate(-1)}
          className="h-10 w-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
        >
          ←
        </button>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Nova Ideia de Pesquisa</h1>
          <p className="text-zinc-400">Forneça um título claro e uma descrição detalhada para sua proposta.</p>
        </div>
      </div>

      <Card className="p-8">
        <form onSubmit={submit} className="space-y-8">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-zinc-100 font-bold">Título da Ideia</Label>
            <Input 
              id="title" 
              placeholder="ex: Computação Distribuída para treinamento de IA" 
              value={title} 
              required
              onChange={(e) => setTitle(e.target.value)} 
            />
            <p className="text-[11px] text-zinc-500 italic">Crie algo chamativo e descritivo.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-zinc-100 font-bold">Descrição Detalhada</Label>
            <Textarea 
              id="description" 
              placeholder="Explique o problema, sua solução proposta e o impacto potencial..."
              value={description} 
              required
              onChange={(e) => setDescription(e.target.value)} 
            />
            <p className="text-[11px] text-zinc-500 italic">Ideias detalhadas recebem 40% mais validações.</p>
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-red-400 text-sm flex items-center gap-3">
              <span>⚠️</span>
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-4 pt-4 border-t border-zinc-800">
            <Button type="button" variant="ghost" onClick={() => navigate('/')}>Cancelar</Button>
            <Button type="submit" className="px-10" disabled={isLoading}>
              {isLoading ? 'Publicando...' : '🚀 Publicar Ideia'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
