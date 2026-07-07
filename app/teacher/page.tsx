import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";

import {
  Users,
  BookOpen,
  ClipboardList,
  Video,
} from "lucide-react";

export default function TeacherPage() {
  return (
    <main className="flex min-h-screen bg-slate-100">

      <DashboardSidebar />

      <section className="flex-1 p-8">

        <DashboardHeader />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="عدد الطلاب"
            value="520"
            icon={Users}
            color="bg-blue-600"
          />

          <StatCard
            title="الكورسات"
            value="8"
            icon={BookOpen}
            color="bg-green-600"
          />

          <StatCard
            title="الفيديوهات"
            value="126"
            icon={Video}
            color="bg-red-500"
          />

          <StatCard
            title="الامتحانات"
            value="35"
            icon={ClipboardList}
            color="bg-purple-600"
          />

        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">

          <div className="rounded-3xl bg-white p-6 shadow-sm">

            <h2 className="mb-5 text-2xl font-bold">
              آخر الكورسات
            </h2>

            <div className="space-y-4">

              <div className="rounded-xl border p-4">
                رياضيات - الدرس الأول
              </div>

              <div className="rounded-xl border p-4">
                التفاضل
              </div>

              <div className="rounded-xl border p-4">
                التكامل
              </div>

            </div>

          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">

            <h2 className="mb-5 text-2xl font-bold">
              آخر الامتحانات
            </h2>

            <div className="space-y-4">

              <div className="rounded-xl border p-4">
                امتحان الوحدة الأولى
              </div>

              <div className="rounded-xl border p-4">
                امتحان المراجعة
              </div>

              <div className="rounded-xl border p-4">
                امتحان شامل
              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}