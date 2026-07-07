import UnitCard from "@/components/lessons/UnitCard";

export default function LessonsPage() {
  return (
    <main className="min-h-screen bg-slate-100">

      <section className="bg-gradient-to-r from-blue-700 to-blue-500 py-14 text-white">

        <div className="mx-auto max-w-7xl px-6">

          <h1 className="text-4xl font-bold">
            الرياضيات
          </h1>

          <p className="mt-3 text-blue-100">
            أ/ أحمد محمد
          </p>

        </div>

      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">

        <div className="rounded-2xl border border-yellow-300 bg-yellow-100 p-6">

          <h2 className="text-2xl font-bold">
            أنت غير مشترك
          </h2>

          <p className="mt-3">
            اشترك مع المدرس لفتح جميع الدروس والامتحانات والملفات.
          </p>

          <button className="mt-5 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white">
            اشترك الآن
          </button>

        </div>

      </section>

      <section className="mx-auto max-w-7xl space-y-6 px-6 pb-20">

        <UnitCard title="📘 الوحدة الأولى" />

        <UnitCard title="📘 الوحدة الثانية" />

        <UnitCard title="📘 الوحدة الثالثة" />

      </section>

    </main>
  );
}
 