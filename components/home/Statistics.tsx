import {
  Users,
  GraduationCap,
  BookOpen,
  Star,
} from "lucide-react";

const stats = [
  {
    title: "طالب",
    value: "10,000+",
    icon: Users,
    color: "bg-blue-600",
  },
  {
    title: "مدرس",
    value: "120+",
    icon: GraduationCap,
    color: "bg-green-600",
  },
  {
    title: "كورس",
    value: "350+",
    icon: BookOpen,
    color: "bg-purple-600",
  },
  {
    title: "رضا الطلاب",
    value: "98%",
    icon: Star,
    color: "bg-orange-500",
  },
];

export default function Statistics() {
  return (
    <section className="bg-slate-900 py-20 text-white">

      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl bg-slate-800 p-8 text-center shadow-lg"
              >
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${item.color}`}
                >
                  <Icon size={34} />
                </div>

                <h3 className="mt-6 text-4xl font-bold">
                  {item.value}
                </h3>

                <p className="mt-2 text-slate-300">
                  {item.title}
                </p>
              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}