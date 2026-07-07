import { Button } from "@/components/ui/button";
import { ArrowLeft, PlayCircle, Users, BookOpen, GraduationCap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-100">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-24 lg:grid-cols-2">

        {/* Text */}
        <div>

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
            🚀 منصة تعليمية حديثة
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight text-slate-900 lg:text-6xl">
            تعلم مع أفضل
            <span className="text-blue-600"> المدرسين </span>
            في مصر
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            سمارت سنتر هي منصة تجمع أفضل المدرسين في مكان واحد،
            لمشاهدة الدروس، حل الامتحانات، متابعة النتائج،
            والدفع الإلكتروني بكل سهولة.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Button size="lg">
              ابدأ الآن
              <ArrowLeft className="mr-2 h-5 w-5" />
            </Button>

            <Button variant="outline" size="lg">
              <PlayCircle className="ml-2 h-5 w-5" />
              مشاهدة المنصة
            </Button>

          </div>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-5">

          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <Users className="mb-5 h-12 w-12 text-blue-600" />

            <h2 className="text-4xl font-bold">
              +15K
            </h2>

            <p className="mt-2 text-slate-500">
              طالب
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <GraduationCap className="mb-5 h-12 w-12 text-green-600" />

            <h2 className="text-4xl font-bold">
              +40
            </h2>

            <p className="mt-2 text-slate-500">
              مدرس
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <BookOpen className="mb-5 h-12 w-12 text-purple-600" />

            <h2 className="text-4xl font-bold">
              +250
            </h2>

            <p className="mt-2 text-slate-500">
              مادة
            </p>
          </div>

          <div className="rounded-3xl bg-blue-600 p-8 text-white shadow-xl">

            <h2 className="text-5xl font-extrabold">
              4.9⭐
            </h2>

            <p className="mt-3">
              متوسط تقييم الطلاب
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}