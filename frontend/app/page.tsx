import Link from 'next/link';

// app/page.tsx - Public Home Page (detailed hero etc later)
export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="bg-gradient-to-r from-navy to-teal text-white py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-gold text-navy px-4 py-2 rounded-full text-sm font-bold mb-4">🏆 Admission Open — Since 2016</span>
            <h1 className="text-baloo text-5xl md:text-6xl font-bold mb-6 leading-tight">
              A Step For Better Tomorrow...
            </h1>
            <p className="text-xl mb-8 opacity-90">Std 1–12 · Science / Commerce / Arts<br/>English / Gujarati / Hindi · CBSE / ICSE / GSEB</p>
            <div className="flex flex-col sm:flex-row gap-4">
<Link href="/contact" className="btn-gold text-lg py-4">Enroll Now →</Link>
              <Link href="/ncert" className="border-2 border-white text-white hover:bg-white hover:text-navy px-6 py-4 rounded-lg font-medium transition-all">📚 Free NCERT Solutions</Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-4 text-sm">
              <span>✅ 100% Success</span>
              <span>✅ Since 2016</span>
              <span>✅ 500+ Students</span>
              <span>✅ Free Study Material</span>
            </div>
          </div>
          <div className="animate-float space-y-4">
            <div className="bg-white/10 backdrop-blur p-6 rounded-2xl card-hover">
              <h3 className="font-bold text-xl mb-2">📐 Maths Class 10</h3>
              <p>Quadratic Equations</p>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-2xl card-hover animate-float animation-delay-1000">
              <h3 className="font-bold text-xl mb-2">⚡ Physics Class 12</h3>
              <p>Important Questions 2026</p>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-2xl card-hover animate-float animation-delay-2000">
              <h3 className="font-bold text-xl mb-2">▶ Organic Chemistry</h3>
              <p>Basics · Class 11</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gradient-to-r from-gold to-amber text-navy py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg font-bold">🎉 New Regular Batches Std 10 & 12 — 1st May! Free Vacation Batches also from 1st May</p>
<Link href="/contact" className="btn-gold mt-4 ml-auto">Contact Us →</Link>
        </div>
      </section>
      {/* More sections: What We Offer, Class Quick-Select, Subjects, Why Join, Testimonials, CTA */}
      <div className="py-20 px-4">
        <h2 className="text-baloo text-4xl font-bold text-center mb-20 text-navy">What We Offer</h2>
        {/* Placeholder cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="card-hover p-8 rounded-2xl shadow-lg border text-center">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-2xl font-bold mb-4 text-navy">Free Study Material</h3>
<Link href="/materials" className="btn-gold">Browse Materials</Link>
          </div>
          {/* Repeat for Videos, Tuition */}
        </div>
      </div>
    </main>
  )
}

