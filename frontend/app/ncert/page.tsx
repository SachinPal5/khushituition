export default function Ncert() {
  return (
    <main className="min-h-screen py-20 px-4">
      <section className="bg-gradient-to-r from-teal to-blue text-white py-24 rounded-3xl mx-4 -mb-20 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-baloo text-5xl font-bold mb-6">NCERT Solutions</h1>
          <p className="text-xl opacity-90">Class 6 to 12 • Free chapter-wise solutions • CBSE / GSEB aligned</p>
        </div>
      </section>
      
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="flex overflow-x-auto gap-2 pb-4 -mb-4">
          {[6,7,8,9,10,11,12].map(cls => (
            <button key={cls} className="px-6 py-3 bg-navy text-white rounded-full font-bold whitespace-nowrap hover:bg-blue transition">
              Class {cls}
            </button>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {/* Subject cards */}
          <div className="card-hover p-8 rounded-3xl border shadow-lg hover:shadow-2xl">
            <h3 className="text-2xl font-bold text-navy mb-4">Maths</h3>
            <p className="text-gray-600 mb-6">15 chapters • CBSE GSEB</p>
            <button className="btn-gold w-full py-4">View Chapters →</button>
          </div>
          {/* More subjects */}
        </div>
      </div>
    </main>
  );
}

