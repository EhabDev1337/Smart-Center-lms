import { Button } from "@/components/ui/button";
import { BookOpen, Star, Users } from "lucide-react";

type TeacherCardProps = {
  name: string;
  subject: string;
  students: number;
  rating: number;
};

export default function TeacherCard({
  name,
  subject,
  students,
  rating,
}: TeacherCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-3xl">
        👨‍🏫
      </div>

      <h3 className="mt-5 text-center text-2xl font-bold">
        {name}
      </h3>

      <p className="mt-2 text-center text-slate-500">
        {subject}
      </p>

      <div className="mt-6 space-y-3">

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Users size={18} />
            الطلاب
          </span>

          <span>{students}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <BookOpen size={18} />
            المادة
          </span>

          <span>{subject}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Star size={18} />
            التقييم
          </span>

          <span>{rating}</span>
        </div>

      </div>

      <Button className="mt-8 w-full">
        عرض الملف الشخصي
      </Button>

    </div>
  );
}