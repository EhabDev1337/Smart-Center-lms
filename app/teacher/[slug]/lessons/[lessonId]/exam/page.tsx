export default function ExamPage() {
  return (
    <main className="min-h-screen bg-slate-100">

      <section className="bg-gradient-to-r from-blue-700 to-blue-500 py-12 text-white">

        <div className="mx-auto max-w-6xl px-6">

          <h1 className="text-4xl font-bold">
            امتحان الدرس الأول
          </h1>

          <p className="mt-2 text-blue-100">
            أ/ أحمد محمد
          </p>

        </div>

      </section>

      <section className="mx-auto max-w-4xl px-6 py-10">

        <div className="rounded-3xl bg-white p-8 shadow-lg">

          <h2 className="mb-8 text-2xl font-bold">
            السؤال الأول
          </h2>

          <p className="mb-8 text-lg">
            ناتج ٢ + ٢ يساوي؟
          </p>

          <div className="space-y-4">

            <button className="w-full rounded-xl border p-4 text-right hover:bg-blue-50">
              أ) ٣
            </button>

            <button className="w-full rounded-xl border p-4 text-right hover:bg-blue-50">
              ب) ٤
            </button>

            <button className="w-full rounded-xl border p-4 text-right hover:bg-blue-50">
              ج) ٥
            </button>

            <button className="w-full rounded-xl border p-4 text-right hover:bg-blue-50">
              د) ٦
            </button>

          </div>

          <div className="mt-10 flex justify-between">

            <button className="rounded-xl border px-6 py-3">
              السؤال السابق
            </button>

            <button className="rounded-xl bg-blue-600 px-8 py-3 text-white">
              السؤال التالي
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}