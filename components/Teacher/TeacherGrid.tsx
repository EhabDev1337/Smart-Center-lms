import TeacherCard from "./TeacherCard";
import { teachers } from "@/data/teachers";

export default function TeacherGrid() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {teachers.map((teacher) => (
            <TeacherCard
              key={teacher.id}
              teacher={teacher}
            />
          ))}

        </div>

      </div>
    </section>
  );
}