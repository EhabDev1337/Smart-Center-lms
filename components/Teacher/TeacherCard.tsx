import Link from "next/link";
import { Star, Users } from "lucide-react";

interface TeacherCardProps {
  teacher: {
    id: number;
    slug: string;
    name: string;
    subject: string;
    grade: string;
    rating: number;
    students: number;
    price: number;
    image: string;
  };
}

export default function TeacherCard({ teacher }: TeacherCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <img
        src={teacher.image}
        alt={teacher.name}
        className="h-72 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="text-2xl font-bold">{teacher.name}</h3>

        <p className="mt-1 text-slate-500">{teacher.subject}</p>

        <p className="text-sm text-slate-400">{teacher.grade}</p>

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

        <div className="mt-5 flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">
            {teacher.price} جنيه
          </span>
        </div>

        <Link
          href={`/teacher/${teacher.slug}`}
          className="mt-6 block rounded-xl bg-blue-600 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
        >
          عرض الملف الشخصي
        </Link>
      </div>
    </div>
  );
}