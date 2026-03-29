export default function Textarea({ className = '', ...props }) {
  const base =
    'block w-full rounded-lg border-0 bg-zinc-900/50 py-2.5 px-3 text-zinc-100 shadow-sm ring-1 ring-inset ring-zinc-800 placeholder:text-zinc-500 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 transition-all duration-200 outline-none hover:ring-zinc-700 min-h-[100px] resize-y'
  return <textarea className={`${base} ${className}`} {...props} />
}
