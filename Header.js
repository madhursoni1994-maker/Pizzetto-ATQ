export default function Header() {
  return (
    <header className="sticky top-0 bg-black/70 backdrop-blur z-40 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-4">
        <div className="flex gap-2 items-center">
          <img src="/logo.png" className="h-10 w-10 rounded-xl ring-2 ring-primary" alt="logo"/>
          <div>
            <div className="font-extrabold tracking-wide">Pizzetto</div>
            <div className="text-[10px] text-white/70 -mt-1">by Foodgasm</div>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm text-white/80">
          <a href="#menu" className="hover:text-white">Menu</a>
          <a href="#specials" className="hover:text-white">Specials</a>
          <a href="#locations" className="hover:text-white">Locations</a>
          <a href="#franchise" className="hover:text-white">Franchise</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
        <a href="tel:+919739324567" className="bg-primary text-black px-3 py-1 rounded-lg font-semibold">Order</a>
      </div>
    </header>
)}
