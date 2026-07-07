import Link from "next/link";
import { Star, Users } from "lucide-react";

interface SubjectTeacherCardProps {
  name: string;
  subject: string;
  rating: number;
  students: number;
  price: number;
  image: string;
  slug: string;
}

export default function SubjectTeacherCard({
  name,
  subject,
  rating,
  students,
  price,
  image,
  slug,
}: SubjectTeacherCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <div className="h-40 bg-gradient-to-r from-blue-700 to-blue-500" />

      <div className="-mt-16 px-6 pb-6">

        <img
          src={image}
          alt={name}
          className="mx-auto h-32 w-32 rounded-full border-4 border-white object-cover"
        />

        <h3 className="mt-5 text-center text-2xl font-bold">
          {name}
        </h3>

        <p className="mt-2 text-center text-slate-500">
          {subject}
        </p>

        <div className="mt-6 flex justify-between">

          <div className="flex items-center gap-2">
            <Star
              size={18}
              className="fill-yellow-400 text-yellow-400"
            />
            <span>{rating}</span>
          </div>

          <div className="flex items-center gap-2">
            <Users size={18} />
            <span>{students}</span>
          </div>

        </div>

        <div className="mt-6 text-center">

          <span className="text-3xl font-bold text-blue-600">
            {price} جنيه
          </span>

        </div>

        <Link
          href={`/teacher/${slug}`}
          className="mt-6 block rounded-xl bg-blue-600 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
        >
          عرض المدرس
        </Link>

      </div>

    </div>
  );
}

