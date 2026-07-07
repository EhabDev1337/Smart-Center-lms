import { Star } from "lucide-react";

const reviews = [
  {
    name: "محمد أحمد",
    grade: "الصف الثالث الثانوي",
    teacher: "أ/ أحمد محمد",
    review:
      "أفضل منصة استخدمتها، الشرح ممتاز والامتحانات ساعدتني جدًا.",
  },
  {
    name: "سارة علي",
    grade: "الصف الثاني الثانوي",
    teacher: "أ/ يوسف حسن",
    review:
      "التعامل سهل جدًا، وقدرت أوصل للدروس بسرعة ومن غير أي تعقيد.",
  },
  {
    name: "عبدالله خالد",
    grade: "الصف الأول الثانوي",
    teacher: "أ/ محمد خالد",
    review:
      "فكرة وجود أكثر من مدرس في مكان واحد ممتازة جدًا.",
  },
];

export default function Reviews() {
  return (
    <section className="bg-white py-20">

      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-4xl font-bold">
          آراء الطلاب
        </h2>

        <p className="mt-3 text-center text-slate-500">
          بعض آراء طلابنا في المنصة.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">

          {reviews.map((review) => (
            <div
              key={review.name}
              className="rounded-3xl border bg-white p-8 shadow-lg"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="leading-8 text-slate-600">
                "{review.review}"
              </p>

              <div className="mt-8 border-t pt-5">
                <h3 className="font-bold">
                  {review.name}
                </h3>

                <p className="text-sm text-slate-500">
                  {review.grade}
                </p>

                <p className="mt-1 text-blue-600">
                  {review.teacher}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}