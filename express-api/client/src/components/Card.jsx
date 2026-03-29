export default function Card({ children, className = '', hover = false, padding = true }) {
  const base = 'rounded-2xl border border-zinc-800 bg-zinc-900/40 backdrop-blur-sm shadow-xl shadow-black/20 overflow-hidden'
  const paddingCls = padding ? 'p-6' : ''
  const hoverCls = hover ? 'transition-all duration-300 hover:bg-zinc-900/60 hover:border-zinc-700/50 hover:shadow-2xl hover:shadow-indigo-900/10 hover:-translate-y-0.5' : ''
  
  return (
    <div className={`${base} ${paddingCls} ${hoverCls} ${className}`}>
      {children}
    </div>
  )
}
