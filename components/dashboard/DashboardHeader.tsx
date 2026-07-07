import { Bell, Search, UserCircle } from "lucide-react";

export default function DashboardHeader() {
  return (
    <div className="mb-10 flex items-center justify-between">

      <div>
        <h1 className="text-4xl font-bold">
          لوحة تحكم الأدمن
        </h1>

        <p className="mt-2 text-slate-500">
          مرحبًا بك في Smart Center 👋
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center rounded-xl border bg-white px-4 py-2 shadow-sm">
          <Search size={18} className="text-slate-400" />

          <input
            placeholder="ابحث..."
            className="mr-3 w-56 outline-none"
          />
        </div>

        <button className="rounded-xl bg-white p-3 shadow-sm hover:bg-slate-100">
          <Bell size={20} />
        </button>

        <button className="rounded-xl bg-white p-3 shadow-sm hover:bg-slate-100">
          <UserCircle size={22} />
        </button>

      </div>

    </div>
  );
}