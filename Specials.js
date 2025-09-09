import MenuGrid from './MenuGrid'
export default function Specials({ items }){
  return (
    <section id="specials" className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-extrabold mb-4">Specials</h2>
      <MenuGrid items={items} />
    </section>
  )
}
