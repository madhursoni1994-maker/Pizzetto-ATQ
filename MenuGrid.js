export default function MenuGrid({ items }){
  if(!items || items.length===0){
    return <div className="text-white/60 text-sm">Menu coming online shortly. Prices as per in-store PDF.</div>
  }
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((it, idx)=>(
        <div key={idx} className="card relative">
          {it.bestseller ? (
            <div className="absolute top-3 left-3 bg-yellow-300 text-black text-[10px] font-bold px-2 py-1 rounded-full">
              ⭐ Bestseller
            </div>
          ) : null}
          {it.img ? <img src={it.img} alt={it.name} className="w-full h-36 object-cover rounded-xl mb-3"/> : null}
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-semibold">{it.name}</div>
              {it.desc ? <div className="text-white/70 text-sm mt-1">{it.desc}</div> : null}
            </div>
            <div className="text-primary font-semibold whitespace-pre text-right">{it.price}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
