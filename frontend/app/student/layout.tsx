'use client';

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50">
      <div className="max-w-7xl mx-auto p-8">
        <h1 className="text-4xl font-bold text-navy mb-8">Student Portal</h1>
        <div className="bg-white rounded-3xl shadow-xl p-12">
          {children}
        </div>
      </div>
    </div>
  );
}

