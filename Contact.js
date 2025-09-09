export default function Contact(){
  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-extrabold mb-4">Contact</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card">
          <div className="space-y-2">
            <div>📞 <a href="tel:+919739324567" className="underline">+91 97393 24567</a></div>
            <div>✉️ <a href="mailto:madhursoni@aol.com" className="underline">madhursoni@aol.com</a></div>
            <div>📸 <a href="https://instagram.com/pizzetto_atq" target="_blank" className="underline">@pizzetto_atq</a></div>
          </div>
        </div>
        <form className="card">
          <label className="block text-sm mb-1">Name</label>
          <input className="w-full mb-3 px-3 py-2 rounded-lg bg-black/40 border border-white/10" placeholder="Your name"/>
          <label className="block text-sm mb-1">Message</label>
          <textarea rows="4" className="w-full mb-3 px-3 py-2 rounded-lg bg-black/40 border border-white/10" placeholder="What would you like to ask?"/>
          <button type="button" className="bg-primary text-black px-4 py-2 rounded-lg font-semibold">Send</button>
        </form>
      </div>
      <footer className="text-center text-white/60 text-sm mt-8">© Pizzetto by Foodgasm · All rights reserved</footer>
    </section>
  )
}
