export default function CoursesSection() {
  const courses = [
    {
      title: "الجبر",
      lessons: 32,
      price: 350,
    },
    {
      title: "التفاضل",
      lessons: 28,
      price: 350,
    },
    {
      title: "الهندسة",
      lessons: 24,
      price: 300,
    },
  ];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-10 text-3xl font-bold">
          الكورسات
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {courses.map((course) => (
            <div
              key={course.title}
              className="rounded-3xl bg-white p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold">
                {course.title}
              </h3>

              <p className="mt-4 text-slate-500">
                عدد الدروس: {course.lessons}
              </p>

              <p className="mt-3 text-2xl font-bold text-blue-600">
                {course.price} جنيه
              </p>

              <button className="mt-8 w-full rounded-xl bg-blue-600 py-3 text-white">
                مشاهدة الكورس
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}