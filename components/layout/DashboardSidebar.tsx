import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CreditCard,
  Settings,
  ClipboardList,
} from "lucide-react";

const items = [
  {
    title: "الرئيسية",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "الطلاب",
    href: "/admin/students",
    icon: Users,
  },
  {
    title: "المدرسين",
    href: "/admin/teachers",
    icon: GraduationCap,
  },
  {
    title: "المواد",
    href: "/admin/subjects",
    icon: BookOpen,
  },
  {
    title: "الامتحانات",
    href: "/admin/exams",
    icon: ClipboardList,
  },
  {
    title: "المدفوعات",
    href: "/admin/payments",
    icon: CreditCard,
  },
  {
    title: "الإعدادات",
    href: "/admin/settings",
    icon: Settings,
  },
];

export default function DashboardSidebar() {
  return (
    <aside className="h-screen w-72 border-l bg-white p-6 shadow-sm">

      <h2 className="mb-10 text-3xl font-extrabold text-blue-600">
        Smart Center
      </h2>

      <nav className="space-y-2">

        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-blue-50 hover:text-blue-600"
            >
              <Icon size={20} />
              {item.title}
            </Link>
          );
        })}

      </nav>

    </aside>
  );
}