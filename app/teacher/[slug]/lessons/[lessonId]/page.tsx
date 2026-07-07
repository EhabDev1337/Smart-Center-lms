export default function LessonPage() {
  return (
    <main className="min-h-screen bg-slate-100">

      {/* Header */}

      <section className="bg-gradient-to-r from-blue-700 to-blue-500 py-12 text-white">

        <div className="mx-auto max-w-7xl px-6">

          <h1 className="text-4xl font-bold">
            الدرس الأول
          </h1>

          <p className="mt-2 text-blue-100">
            أ/ أحمد محمد
          </p>

        </div>

      </section>

      {/* Video */}

      <section className="mx-auto max-w-7xl px-6 py-8">

        <div className="overflow-hidden rounded-3xl bg-black shadow-xl">

          <div className="flex aspect-video items-center justify-center text-2xl font-bold text-white">

            🎥 مشغل الفيديو

          </div>

        </div>

      </section>

      {/* Lesson Files */}

      <section className="mx-auto max-w-7xl px-6">

        <div className="rounded-3xl bg-white p-8 shadow">

          <h2 className="mb-6 text-2xl font-bold">
            ملفات الدرس
          </h2>

          <div className="space-y-4">

            <button className="w-full rounded-xl border p-