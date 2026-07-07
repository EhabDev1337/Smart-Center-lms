import SubjectTeacherCard from "@/components/subject/SubjectTeacherCard";

export default function SubjectPage() {
  return (
    <main className="min-h-screen bg-slate-100">

      <section className="bg-gradient-to-r from-blue-700 to-blue-500 py-16 text-white">

        <div className="mx-auto max-w-7xl px-6">

          <h1 className="text-5xl font-bold">
            الرياضيات
          </h1>

          <p className="mt-3 text-lg text-blue-100">
            اختر المدرس المناسب لك وابدأ رحلتك التعليمية.
          </p>

        </div>

      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">

        <h2 className="mb-10 text-3xl font-bold">
          مدرسو المادة
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          <SubjectTeacherCard
            name="أ/ أحمد محمد"
            subject="رياضيات"
            rating={4.9}
            students={2350}
            price={350}
            image="/teachers/teacher1.jpg"
            slug="ahmed"
          />

          <SubjectTeacherCard
            name="أ/ ماهر السيد"
            subject="رياضيات"
            rating={5}
            students={4100}
            price={450}
            image="/teachers/teacher2.jpg"
            slug="maher"
          />

          <SubjectTeacherCard
            name="أ/ محمد خالد"
            subject="رياضيات"
            rating={4.8}
            students={1850}
            price={300}
            image="/teachers/teacher3.jpg"
            slug="mohamed"
          />

        </div>

      </section>

    </main>
  );
}