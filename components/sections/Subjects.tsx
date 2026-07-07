const subjects = [
  { name: "الرياضيات", icon: "📘" },
  { name: "الفيزياء", icon: "⚛️" },
  { name: "الكيمياء", icon: "🧪" },
  { name: "الأحياء", icon: "🧬" },
  { name: "اللغة العربية", icon: "📖" },
  { name: "اللغة الإنجليزية", icon: "🇬🇧" },
];

export default function Subjects() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold">المواد الدراسية</h2>
          <p className="mt-4 text-gray-500">
            اختر المادة التي تريد دراستها
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-14">
          {subjects.map((subject) => (
            <div
              key={subject.name}
              className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition p-8 text-center"
            >
              <div className="text-6xl">{subject.icon}</div>

              <h3 className="mt-6 text-2xl font-bold">
                {subject.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}