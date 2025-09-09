import { useEffect, useState } from 'react'
const VIDEO_URL = "https://videos.pexels.com/video-files/6289357/6289357-uhd_3840_2160_25fps.mp4";

function useBogoCountdown() {
  const [text, setText] = useState("--:--:--");
  useEffect(() => {
    function nextEnd() {
      const now = new Date();
      const day = now.getDay();
      const end = new Date(now);
      if (day === 2 || day === 3) { end.setHours(23,59,59,999); }
      else { const d = (2 - day + 7) % 7 || 7; end.setDate(now.getDate()+d); end.setHours(23,59,59,999); }
      return end;
    }
    function tick() {
      const now = new Date();
      const end = nextEnd();
      const diff = end - now;
      const h = Math.max(0, Math.floor(diff / (1000*60*60)));
      const m = Math.max(0, Math.floor((diff / (1000*60)) % 60));
      const s = Math.max(0, Math.floor((diff / 1000) % 60));
      const pad = (n)=> n.toString().padStart(2,"0");
      setText(`${pad(h)}:${pad(m)}:${pad(s)}`);
    }
    tick(); const t = setInterval(tick, 1000); return ()=>clearInterval(t);
  }, []);
  return text;
}

export default function Hero(){
  const countdown = useBogoCountdown();
  return (
    <section className="relative overflow-hidden h-[80vh] flex items-center">
      <video className="absolute inset-0 w-full h-full object-cover opacity-35" src={VIDEO_URL} autoPlay muted loop />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black"></div>
      <div className="relative z-10 max-w-3xl mx-auto text-center px-4">
        <div className="bg-primary text-black rounded-xl inline-block px-4 py-2 mb-4 font-semibold shadow-soft">
          🎁 BOGO: Tue & Wed (Medium & Large) • Ends in {countdown}
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">Slices of joy.<span className="block text-primary">Baked the bold way.</span></h1>
        <p className="mt-3 text-white/80">Pizza, Chinese, burgers, pastas & more in Amritsar.</p>
        <div className="mt-6 flex gap-4 justify-center">
          <a href="tel:+919739324567" className="bg-primary text-black px-4 py-2 rounded-lg font-semibold">📞 Order Now</a>
          <a href="#menu" className="border border-white/20 px-4 py-2 rounded-lg font-semibold">See Menu</a>
        </div>
      </div>
    </section>
  )
}
