export default function Locations(){
  return (
    <section id="locations" className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-extrabold mb-4">Locations</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card">
          <div className="font-semibold">Basant Avenue, Amritsar</div>
          <div className="text-white/70 text-sm mb-3">Home delivery available on call.</div>
          <div className="flex gap-3">
            <a className="tab tab-active" href="tel:+919739324567">📞 Call</a>
            <a className="tab" target="_blank" href="https://maps.google.com/?q=Basant Avenue, Amritsar">📍 Map</a>
          </div>
        </div>
        <div className="card">
          <div className="font-semibold">Ajit Nagar, Amritsar</div>
          <div className="text-white/70 text-sm mb-3">Home delivery available on call.</div>
          <div className="flex gap-3">
            <a className="tab tab-active" href="tel:+919739324567">📞 Call</a>
            <a className="tab" target="_blank" href="https://maps.google.com/?q=Ajit Nagar, Amritsar">📍 Map</a>
          </div>
        </div>
      </div>
    </section>
  )
}
