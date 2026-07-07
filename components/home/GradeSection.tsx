import {
  GraduationCap,
  BookOpen,
  School,
  Award,
} from "lucide-react";

const grades = [
  {
    title: "الصف الثالث الإعدادي",
    icon: School,
    color: "from-blue-600 to-blue-500",
  },
  {
    title: "الصف الأول الثانوي",
    icon: GraduationCap,
    color: "from-purple-600 to-purple-500",
  },
  {
    title: "الصف الثاني الثانوي",
    icon: BookOpen,
    color: "from-green-600 to-green-500",
  },
  {
    title: "الصف الثالث الثانوي",
    icon: Award,
    color: "from-red-600 to-red-500",
  },
];

export default function GradeSection() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-4xl font-bold">
          اختر صفك الدراسي
        </h2>

        <p className="mt-3 text-center text-slate-500">
          ابدأ رحلتك التعليمية باختيار الصف الدراسي.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {grades.map((grade) => {
            const Icon = grade.icon;

            return (
              <div
                key={grade.title}
                className={`cursor-pointer rounded-3xl bg-gradient-to-r ${grade.color} p-8 text-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl`}
              >
                <Icon size={55} />

                <h3 className="mt-8 text-2xl font-bold">
                  {grade.title}
                </h3>

                <p className="mt-3 text-white/80">
                  اضغط لاستعراض المواد والمدرسين.
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}