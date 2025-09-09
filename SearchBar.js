export default function SearchBar({ value, onChange }){
  return (
    <div className="relative">
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full md:w-80 px-4 py-2 rounded-full bg-black/40 border border-white/10 outline-none focus:border-primary"
        placeholder="Search menu… (e.g., Paneer, Noodles)"
      />
      <span className="absolute right-4 top-2.5 text-white/40 text-sm">⌕</span>
    </div>
  )
}
