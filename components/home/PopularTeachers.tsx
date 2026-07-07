import { Star, Users } from "lucide-react";

const teachers = [
  {
    id: 1,
    name: "أ/ أحمد محمد",
    subject: "الرياضيات",
    rating: 4.9,
    students: "2,350",
    image: "https://i.pravatar.cc/300?img=11",
  },
  {
    id: 2,
    name: "أ/ محمد خالد",
    subject: "الفيزياء",
    rating: 4.8,
    students: "1,870",
    image: "https://i.pravatar.cc/300?img=12",
  },
  {
    id: 3,
    name: "أ/ يوسف حسن",
    subject: "الكيمياء",
    rating: 5.0,
    students: "3,120",
    image: "https://i.pravatar.cc/300?img=13",
  },
  {
    id: 4,
    name: "أ/ إبراهيم علي",
    subject: "اللغة العربية",
    rating: 4.7,
    students: "1,540",
    image: "https://i.pravatar.cc/300?img=14",
  },
];

export default function PopularTeachers() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">
            أشهر المدرسين
          </h2>

          <p className="mt-3 text-slate-500">
            اختر من أفضل المدرسين على المنصة.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="overflow-hidden rounded-3xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={teacher.image}
                alt={teacher.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-xl font-bold">
                  {teacher.name}
                </h3>

                <p className="mt-1 text-slate-500">
                  {teacher.subject}
                </p>

                <div className="mt-5 flex items-center justify-between">

                  <div className="flex items-center gap-2">
                    <Star
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />

                    <span>{teacher.rating}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Users size={18} />

                    <span>{teacher.students}</span>
                  </div>

                </div>

                <button className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-white transition hover:bg-blue-700">
                  عرض الملف الشخصي
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}