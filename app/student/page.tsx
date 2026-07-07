import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";

import {
  BookOpen,
  ClipboardCheck,
  Trophy,
  PlayCircle,
} from "lucide-react";

export default function StudentPage() {
  return (
    <main className="flex min-h-screen bg-slate-100">

      <DashboardSidebar />

      <section className="flex-1 p-8">

        <DashboardHeader />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="الكورسات"
            value="6"
            icon={BookOpen}
            color="bg-blue-600"
          />

          <StatCard
            title="الفيديوهات"
            value="128"
            icon={PlayCircle}
            color="bg-red-500"
          />

          <StatCard
            title="الامتحانات"
            value="24"
            icon={ClipboardCheck}
            color="bg-green-600"
          />

          <StatCard
            title="الدرجة"
            value="98%"
            icon={Trophy}
            color="bg-yellow-500"
          />

        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          <div className="rounded-3xl bg-white p-6 shadow-sm">

            <h2 className="mb-5 text-2xl font-bold">
              آخر الدروس
            </h2>

            <div className="space-y-4">

              <div className="rounded-xl border p-4">
                📘 الدرس الأول - الجبر
              </div>

              <div className="rounded-xl border p-4">
                📗 قوانين التفاضل
              </div>

              <div className="rounded-xl border p-4">
                📙 التكامل
              </div>

            </div>

          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">

            <h2 className="mb-5 text-2xl font-bold">
              الامتحانات القادمة
            </h2>

            <div className="space-y-4">

              <div className="rounded-xl border p-4">
                امتحان الوحدة الأولى
              </div>

              <div className="rounded-xl border p-4">
                امتحان نصف الترم
              </div>

              <div className="rounded-xl border p-4">
                الامتحان النهائي
              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}