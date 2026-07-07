import {
  Calculator,
  Atom,
  FlaskConical,
  BookOpen,
  Languages,
  Globe2,
  Brain,
  Landmark,
} from "lucide-react";

const subjects = [
  {
    title: "الرياضيات",
    icon: Calculator,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "الفيزياء",
    icon: Atom,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "الكيمياء",
    icon: FlaskConical,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "الأحياء",
    icon: Brain,
    color: "bg-red-100 text-red-600",
  },
  {
    title: "اللغة العربية",
    icon: BookOpen,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "اللغة الإنجليزية",
    icon: Languages,
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "التاريخ",
    icon: Landmark,
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    title: "الجغرافيا",
    icon: Globe2,
    color: "bg-indigo-100 text-indigo-600",
  },
];

export default function Subjects() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">
            المواد الدراسية
          </h2>

          <p className="mt-3 text-slate-500">
            اختر المادة ثم اختر أفضل مدرس يناسبك.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {subjects.map((subject) => {
            const Icon = subject.icon;

            return (
              <button
                key={subject.title}
                className="rounded-3xl bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${subject.color}`}
                >
                  <Icon size={34} />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {subject.title}
                </h3>
              </button>
            );
          })}

        </div>

      </div>
    </section>
  );
}