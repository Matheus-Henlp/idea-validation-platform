import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function DashboardLayout({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const isAuthenticated = !!localStorage.getItem('token')

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  function logout() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  const navItems = [
    { name: 'Início', path: '/', icon: '📊' },
    { name: 'Criar Ideia', path: '/create', icon: '💡', protected: true },
  ]

  const authItems = [
    { name: 'Entrar', path: '/login', icon: '🔑' },
    { name: 'Cadastrar', path: '/register', icon: '📝' },
  ]

  const activeClass = 'bg-indigo-600/10 text-indigo-400 ring-1 ring-inset ring-indigo-500/20'
  const inactiveClass = 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'

  return (
    <div className="flex min-h-screen bg-zinc-950">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex w-64 flex-col fixed inset-y-0 border-r border-zinc-800 bg-zinc-950/50 backdrop-blur-xl">
        <div className="flex h-16 shrink-0 items-center px-6 border-b border-zinc-800">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
              <span className="text-white text-lg">🚀</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">IdeaLab</span>
          </Link>
        </div>
        
        <nav className="flex flex-1 flex-col gap-y-7 px-4 py-6">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" className="-mx-2 space-y-1">
                {navItems.filter(item => !item.protected || isAuthenticated).map((item) => (
                  <li key={item.name}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `group flex gap-x-3 rounded-lg p-2 text-sm leading-6 font-semibold transition-all duration-200 ${
                          isActive ? activeClass : inactiveClass
                        }`
                      }
                    >
                      <span className="text-lg">{item.icon}</span>
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>

            {!isAuthenticated && (
              <li>
                <div className="text-xs font-semibold leading-6 text-zinc-500 uppercase tracking-wider mb-2 px-2">Conta</div>
                <ul role="list" className="-mx-2 space-y-1">
                  {authItems.map((item) => (
                    <li key={item.name}>
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `group flex gap-x-3 rounded-lg p-2 text-sm leading-6 font-semibold transition-all duration-200 ${
                            isActive ? activeClass : inactiveClass
                          }`
                        }
                      >
                        <span className="text-lg">{item.icon}</span>
                        {item.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
            )}

            {isAuthenticated && (
              <li className="mt-auto">
                <button
                  onClick={logout}
                  className="group -mx-2 flex w-full gap-x-3 rounded-lg p-2 text-sm font-semibold leading-6 text-zinc-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200"
                >
                  <span className="text-lg">🚪</span>
                  Sair
                </button>
              </li>
            )}
          </ul>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-md px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-zinc-400 lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="text-2xl">☰</span>
          </button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6 justify-end items-center">
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <div className="hidden sm:flex sm:items-center sm:gap-x-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest">Rede Ativa</span>
              </div>
              <div className="h-6 w-px bg-zinc-800 lg:block"></div>
              <div className="flex items-center gap-x-4 text-sm font-semibold leading-6 text-zinc-100">
                <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
                  👤
                </div>
                <span className="hidden lg:inline">Conta</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>

        <footer className="border-t border-zinc-900 py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm leading-5 text-zinc-500">
              &copy; 2026 IdeaLab. Desenvolvido para criadores modernos.
            </p>
            <div className="flex gap-x-6">
              <span className="text-xs text-zinc-600 font-mono uppercase tracking-tighter">v1.0.4 - estável</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile Menu Overlay (Simulated) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-zinc-950/80 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <nav className="fixed inset-y-0 left-0 w-64 bg-zinc-950 border-r border-zinc-800 p-6 flex flex-col shadow-2xl">
             <div className="flex items-center gap-2 mb-10">
               <span className="text-2xl">🚀</span>
               <span className="text-xl font-bold">IdeaLab</span>
             </div>
             <div className="space-y-4">
                {navItems.filter(item => !item.protected || isAuthenticated).map((item) => (
                  <NavLink key={item.name} to={item.path} className="flex gap-3 text-lg font-medium text-zinc-300">
                    {item.icon} {item.name}
                  </NavLink>
                ))}
                <hr className="border-zinc-800" />
                {!isAuthenticated ? authItems.map((item) => (
                  <NavLink key={item.name} to={item.path} className="flex gap-3 text-lg font-medium text-zinc-300">
                    {item.icon} {item.name}
                  </NavLink>
                )) : (
                  <button onClick={logout} className="flex gap-3 text-lg font-medium text-red-400">
                    🚪 Sair
                  </button>
                )}
             </div>
          </nav>
        </div>
      )}
    </div>
  )
}
