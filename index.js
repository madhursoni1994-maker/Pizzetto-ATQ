import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Tabs from '@/components/Tabs'
import MenuGrid from '@/components/MenuGrid'
import Specials from '@/components/Specials'
import Locations from '@/components/Locations'
import Franchise from '@/components/Franchise'
import Contact from '@/components/Contact'
import menu from '@/menu.json'
import SearchBar from '@/components/SearchBar'

const tabs = [
  { key: 'veg_pizzas', label:'Veg Pizzas' },
  { key: 'nonveg_pizzas', label:'Non-Veg Pizzas' },
  { key: 'chinese', label:'Chinese' },
  { key: 'pastas', label:'Pastas' },
  { key: 'burgers', label:'Burgers' },
  { key: 'sandwiches', label:'Sandwiches' },
  { key: 'wraps', label:'Wraps' },
  { key: 'sides', label:'Sides' },
  { key: 'desserts_beverages', label:'Desserts & Beverages' },
];

export default function Home(){
  const [active, setActive] = useState('veg_pizzas');
      const [query, setQuery] = useState('');
      const filtered = (menu[active]||[]).filter(it => {
        if(!query) return true;
        const q = query.toLowerCase();
        return (it.name||'').toLowerCase().includes(q) || (it.desc||'').toLowerCase().includes(q);
      });

  return (
    <main>
      <Header />
      <Hero />

      <section id="menu" className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-extrabold">Menu</h2>
          <div className="text-sm bg-yellow-300/20 text-yellow-200 px-3 py-1 rounded-full border border-yellow-300/30">Chinese highlighted</div>
        </div>
        <Tabs tabs={tabs} active={active} onChange={setActive} />
        <div className="mt-6">
          <MenuGrid items={menu[active]} accent={active==='chinese' ? 'yellow' : 'white'} />
        </div>
      </section>

      <Specials items={menu.specials} />
      <Locations />
      <Franchise />
      <Contact />
    </main>
  )
}
