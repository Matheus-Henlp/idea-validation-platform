export default function Label({ children, className = '', htmlFor }) {
  return (
    <label htmlFor={htmlFor} className={`block text-sm font-medium text-zinc-300 mb-1 ${className}`}>
      {children}
    </label>
  )
}
