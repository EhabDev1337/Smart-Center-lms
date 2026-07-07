export default function Stats() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-8">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          <div className="bg-slate-50 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition">
            <h2 className="text-4xl font-bold text-blue-600">+25</h2>
            <p className="mt-3 text-gray-600">مدرس</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition">
            <h2 className="text-4xl font-bold text-blue-600">+5000</h2>
            <p className="mt-3 text-gray-600">طالب</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition">
            <h2 className="text-4xl font-bold text-blue-600">+300</h2>
            <p className="mt-3 text-gray-600">فيديو تعليمي</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition">
            <h2 className="text-4xl font-bold text-blue-600">+100</h2>
            <p className="mt-3 text-gray-600">امتحان</p>
          </div>

        </div>

      </div>
    </section>
  );
}