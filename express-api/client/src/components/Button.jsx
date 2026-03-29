export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 shadow-sm'
  
  const variants = {
    primary:
      'bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:outline-indigo-600 shadow-indigo-900/20',
    secondary:
      'bg-zinc-800 text-zinc-100 hover:bg-zinc-700 focus-visible:outline-zinc-700 shadow-zinc-950/40 border border-zinc-700/50',
    ghost: 
      'bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-800/50 focus-visible:outline-zinc-800 shadow-none border border-transparent',
    danger:
      'bg-red-600/10 text-red-400 border border-red-500/20 hover:bg-red-600/20 focus-visible:outline-red-600 shadow-red-900/10',
  }
  
  const cls = `${base} ${variants[variant] || variants.primary} ${className}`
  
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
