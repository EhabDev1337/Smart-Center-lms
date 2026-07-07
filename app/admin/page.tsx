import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import StudentsTable from "@/components/dashboard/StudentsTable";
import RevenueChart from "@/components/dashboard/RevenueChart";

import {
  Users,
  GraduationCap,
  Wallet,
  BookOpen,
} from "lucide-react";

export default function AdminPage() {
  return (
    <main className="flex min-h-screen bg-slate-100">

      <DashboardSidebar />

      <section className="flex-1 p-8">

        <DashboardHeader />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="عدد الطلاب"
            value="15,420"
            icon={Users}
            color="bg-blue-600"
          />

          <StatCard
            title="عدد المدرسين"
            value="42"
            icon={GraduationCap}
            color="bg-green-600"
          />

          <StatCard
            title="الإيرادات"
            value="185,000 ج.م"
            icon={Wallet}
            color="bg-orange-500"
          />

          <StatCard
            title="عدد الكورسات"
            value="126"
            icon={BookOpen}
            color="bg-purple-600"
          />

        </div>

        <div className="mt-8">
          <RevenueChart />
        </div>

        <StudentsTable />

      </section>

    </main>
  );
}