import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '../api'
import Card from '../components/Card'
import Label from '../components/Label'
import Input from '../components/Input'
import Textarea from '../components/Textarea'
import Button from '../components/Button'

export default function IdeaDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [idea, setIdea] = useState(null)
  const [feedbacks, setFeedbacks] = useState([])
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    Promise.all([
      api.ideas.get(id),
      api.feedback.listByIdea(id)
    ])
    .then(([ideaData, feedbackList]) => {
      setIdea(ideaData)
      setFeedbacks(feedbackList.value || feedbackList)
    })
    .catch((err) => setError(err.message))
    .finally(() => setIsLoading(false))
  }, [id])

  async function submit(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setIsSubmitting(true)
    try {
      await api.feedback.add(id, Number(rating), comment)
      setMessage('Feedback enviado com sucesso!')
      setComment('')
      setRating(5)
      
      const [updatedIdea, updatedFeedbacks] = await Promise.all([
        api.ideas.get(id),
        api.feedback.listByIdea(id)
      ])
      setIdea(updatedIdea)
      setFeedbacks(updatedFeedbacks.value || updatedFeedbacks)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) return (
    <div className="max-w-5xl mx-auto space-y-8 animate-pulse">
      <div className="h-64 bg-zinc-900 rounded-3xl border border-zinc-800"></div>
      <div className="h-96 bg-zinc-900 rounded-3xl border border-zinc-800"></div>
    </div>
  )

  if (!idea) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold text-white">Ideia não encontrada</h2>
      <Button className="mt-4" onClick={() => navigate('/')}>Voltar ao Painel</Button>
    </div>
  )

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      {/* Idea Header Card */}
      <section>
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigate('/')}
            className="h-10 w-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
          >
            ←
          </button>
          <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest">Proposta de Pesquisa</span>
        </div>

        <Card className="p-10 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <h1 className="text-4xl font-extrabold tracking-tight text-white">{idea.title}</h1>
              <div className="shrink-0 flex items-center gap-3 px-6 py-3 rounded-2xl bg-indigo-600 shadow-xl shadow-indigo-900/40">
                <span className="text-xs font-bold text-indigo-100 uppercase tracking-tighter">Pontuação</span>
                <span className="text-3xl font-black text-white">{Math.round((idea.validationScore || 0) * 10) / 10}</span>
              </div>
            </div>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-xl text-zinc-300 leading-relaxed font-medium whitespace-pre-wrap">
                {idea.description}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-zinc-800 flex flex-wrap gap-6 text-sm text-zinc-500 font-medium">
              <div className="flex items-center gap-2">
                <span className="text-lg">📅</span> Publicado em {new Date(idea.createdAt).toLocaleDateString('pt-BR')}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">👤</span> Criado por Membro da Comunidade
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">💬</span> {feedbacks.length} Feedbacks
              </div>
            </div>
          </div>

          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 blur-3xl opacity-10 pointer-events-none">
            <div className="aspect-square w-[300px] rounded-full bg-indigo-500"></div>
          </div>
        </Card>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Feedback List */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            Insights da Comunidade
            <span className="text-xs font-normal text-zinc-500 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">Mais Recentes</span>
          </h2>
          
          <div className="space-y-4">
            {feedbacks.map((f) => (
              <Card key={f._id} className="p-5 hover:bg-zinc-900/60 transition-colors border-zinc-800/50">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center text-xs border border-zinc-600">
                      U
                    </div>
                    <div>
                      <div className="text-sm font-bold text-zinc-200">Usuário Anônimo</div>
                      <div className="text-[10px] text-zinc-500 uppercase tracking-widest">{new Date(f.createdAt).toLocaleDateString('pt-BR')}</div>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(star => (
                      <span key={star} className={`text-sm ${star <= f.rating ? 'grayscale-0' : 'grayscale opacity-20'}`}>⭐</span>
                    ))}
                  </div>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.comment}</p>
              </Card>
            ))}
            
            {feedbacks.length === 0 && (
              <div className="py-12 text-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/20">
                <p className="text-zinc-500 italic">Nenhum insight compartilhado ainda. Seja o primeiro a validar!</p>
              </div>
            )}
          </div>
        </div>

        {/* Feedback Form Sidebar */}
        <aside className="space-y-6">
          <h2 className="text-2xl font-bold text-white">Sua Validação</h2>
          <Card className="sticky top-24 p-6 border-indigo-500/20 bg-indigo-500/[0.02]">
            <form onSubmit={submit} className="space-y-6">
              <div>
                <Label htmlFor="rating" className="text-zinc-100 font-bold mb-3 block">Como você avalia?</Label>
                <div className="flex items-center justify-between bg-zinc-950/50 rounded-xl p-2 border border-zinc-800">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      className={`h-10 w-10 rounded-lg flex items-center justify-center text-lg transition-all ${
                        rating >= num ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20 scale-110' : 'text-zinc-600 hover:text-zinc-400'
                      }`}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="comment" className="text-zinc-100 font-bold">Detalhes do Feedback</Label>
                <Textarea 
                  id="comment" 
                  placeholder="O que torna essa ideia boa ou o que poderia ser melhorado?" 
                  value={comment} 
                  required
                  onChange={(e) => setComment(e.target.value)} 
                />
              </div>

              {error && (
                <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-red-400 text-xs">
                  {error}
                </div>
              )}

              {message && (
                <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-emerald-400 text-xs">
                  {message}
                </div>
              )}

              <Button type="submit" className="w-full py-3" disabled={isSubmitting}>
                {isSubmitting ? 'Enviando...' : '✨ Compartilhar Insight'}
              </Button>
            </form>
          </Card>
        </aside>
      </div>
    </div>
  )
}
