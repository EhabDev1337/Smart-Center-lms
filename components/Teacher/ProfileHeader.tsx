import { Star, Users, BookOpen } from "lucide-react";

export default function ProfileHeader() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-16 lg:flex-row">

        <img
          src="/teachers/teacher1.jpg"
          alt="Teacher"
          className="h-56 w-56 rounded-full border-4 border-white object-cover shadow-2xl"
        />

        <div className="flex-1">

          <h1 className="text-5xl font-bold">
            أ/ أحمد محمد
          </h1>

          <p className="mt-3 text-xl opacity-90">
            مدرس الرياضيات للمرحلة الثانوية
          </p>

          <div className="mt-8 flex flex-wrap gap-6">

            <div className="flex items-center gap-2">
              <Star className="fill-yellow-400 text-yellow-400" />
              <span>4.9</span>
            </div>

            <div className="flex items-center gap-2">
              <Users />
              <span>2350 طالب</span>
            </div>

            <div className="flex items-center gap-2">
              <BookOpen />
              <span>12 كورس</span>
            </div>

          </div>

          <div className="mt-8 flex flex-wrap gap-4">

            <button className="rounded-xl bg-white px-8 py-3 font-bold text-blue-700 transition hover:scale-105">
              اشترك الآن
            </button>

            <button className="rounded-xl border border-white px-8 py-3 transition hover:bg-white hover:text-blue-700">
              مشاهدة الفيديو التعريفي
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}