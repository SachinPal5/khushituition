export default function About() {
  return (
    <main className="min-h-screen py-20 px-4">
      <section className="bg-gradient-to-r from-navy to-blue text-white py-24 px-4 rounded-3xl mx-4 -mb-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-baloo text-5xl font-bold mb-6">About Khushi Group Tuition</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto leading-relaxed">Founded 2016 in Narol, Ahmedabad. 500+ students, 100% board success. Best tuition for CBSE GSEB ICSE.</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 px-4 py-20">
        <div>
          <h2 className="text-baloo text-4xl font-bold text-navy mb-8">Our Story</h2>
          <p className="text-lg leading-relaxed text-gray-700 mb-8">
            Khushi Group Tuition was founded in 2016 with a simple mission: make quality education accessible to every student in Ahmedabad. 
            From a small classroom in Narol, we've grown to serve 500+ students across Std 1-12.
          </p>
          <div className="grid grid-cols-2 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-teal mb-2">500+</div>
              <div>Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gold mb-2">100%</div>
              <div>Success</div>
            </div>
          </div>
        </div>
        <div className="space-y-8">
          <h3 className="text-3xl font-bold text-navy">What Makes Us Different</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-teal/10 rounded-xl">
              <span className="text-2xl">✅</span>
              <span>Free NCERT Solutions Cl.6–12</span>
            </div>
            <div className="flex items-start gap-3 p-4 bg-teal/10 rounded-xl">
              <span className="text-2xl">✅</span>
              <span>Important Questions yearly</span>
            </div>
            {/* More features */}
          </div>
        </div>
      </div>

      {/* Streams Table, Location */}
    </main>
  );
}

