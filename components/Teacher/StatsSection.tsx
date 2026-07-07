import { Users, BookOpen, Star, Trophy } from "lucide-react";

const stats = [
  {
    title: "طالب",
    value: "2,350",
    icon: Users,
  },
  {
    title: "كورس",
    value: "12",
    icon: BookOpen,
  },
  {
    title: "التقييم",
    value: "4.9",
    icon: Star,
  },
  {
    title: "سنوات الخبرة",
    value: "15",
    icon: Trophy,
  },
];

export default function StatsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border p-8 text-center shadow-sm hover:shadow-xl transition"
              >
                <Icon className="mx-auto text-blue-600" size={42} />

                <h3 className="mt-5 text-4xl font-bold">
                  {item.value}
                </h3>

                <p className="mt-2 text-slate-500">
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