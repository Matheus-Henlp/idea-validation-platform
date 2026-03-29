import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import Card from '../components/Card'
import Button from '../components/Button'

export default function Home() {
  const [ideas, setIdeas] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    api.ideas
      .list()
      .then((data) => {
        setIdeas(data)
        setIsLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setIsLoading(false)
      })
  }, [])

  return (
    <div className="space-y-10">
      {/* Hero / Header Section */}
      <div className="relative overflow-hidden rounded-3xl bg-zinc-900 px-8 py-12 shadow-2xl border border-zinc-800">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Explore sua próxima grande <span className="text-indigo-500">Pesquisa</span>
          </h1>
          <p className="mt-4 text-lg text-zinc-400 leading-relaxed">
            Um espaço colaborativo para compartilhar, validar e evoluir ideias de pesquisa inovadoras.
            Junte-se à comunidade e ajude a construir o futuro.
          </p>
          <div className="mt-8 flex gap-4">
            <Link to="/create">
              <Button size="lg">🚀 Criar Nova Ideia</Button>
            </Link>
            <Button variant="ghost">Saiba Mais →</Button>
          </div>
        </div>
        
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 blur-3xl opacity-20">
          <div className="aspect-square w-[400px] rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500"></div>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-red-400 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* Grid Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            Ideias em Alta
            <span className="inline-flex items-center rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
              {ideas.length} no total
            </span>
          </h2>
          <div className="flex gap-2">
             <button className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition">🔍</button>
             <button className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition">⚡</button>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 rounded-2xl bg-zinc-900/50 animate-pulse border border-zinc-800"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ideas.map((idea) => (
              <Link key={idea._id} to={`/ideas/${idea._id}`} className="group block">
                <Card hover className="h-full flex flex-col group-hover:ring-2 group-hover:ring-indigo-500/20">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="h-10 w-10 rounded-xl bg-indigo-600/10 flex items-center justify-center text-xl shadow-inner">
                        💡
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-950/50 border border-zinc-800 text-xs font-bold text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        ⭐ {Math.round((idea.validationScore || 0) * 10) / 10}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                      {idea.title}
                    </h3>
                    <p className="text-zinc-400 line-clamp-3 text-sm leading-relaxed mb-6">
                      {idea.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800 flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2">
                       <div className="h-6 w-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[10px]">👤</div>
                       <span className="text-xs text-zinc-500 font-medium">Autor</span>
                    </div>
                    <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                      Explorar →
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {!isLoading && ideas.length === 0 && (
          <div className="text-center py-20 rounded-3xl border-2 border-dashed border-zinc-800">
            <div className="text-4xl mb-4">🏜️</div>
            <h3 className="text-xl font-bold text-white mb-2">Nenhuma ideia encontrada</h3>
            <p className="text-zinc-500 mb-6">Seja o primeiro a compartilhar uma ideia de pesquisa inovadora!</p>
            <Link to="/create">
              <Button>Criar sua primeira ideia</Button>
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}
