export default function MaterialsPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-baloo font-bold text-navy mb-8 text-center">Free Study Materials</h1>
        <p className="text-xl text-gray-600 mb-12 text-center max-w-2xl mx-auto">Download class-wise materials, notes, worksheets for all subjects.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border">
            <h3 className="text-2xl font-bold text-navy mb-2">Class 10 Maths</h3>
            <p className="text-gray-600 mb-4">Quadratic Equations, Triangles, Circles</p>
            <a href="#" className="btn-gold block text-center py-3 font-bold">Download PDF</a>
          </div>
          {/* More material cards */}
        </div>
      </div>
    </div>
  );
}

