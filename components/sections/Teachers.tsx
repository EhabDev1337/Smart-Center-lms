import TeacherCard from "@/components/cards/TeacherCard";
import { teachers } from "@/data/teachers";

export default function Teachers() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <h2 className="text-4xl font-extrabold">
            أفضل المدرسين
          </h2>

          <p className="mt-4 text-slate-500">
            نخبة من أفضل المدرسين على منصة سمارت سنتر
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {teachers.map((teacher) => (
            <TeacherCard
              key={teacher.id}
              name={teacher.name}
              subject={teacher.subject}
              students={teacher.students}
              rating={teacher.rating}
            />
          ))}
        </div>

      </div>
    </section>
  );
}