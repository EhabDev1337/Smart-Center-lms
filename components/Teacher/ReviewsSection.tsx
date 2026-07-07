import { Star } from "lucide-react";

const reviews = [
  {
    name: "محمد أحمد",
    grade: "الثالث الثانوي",
    comment: "شرح ممتاز وسهل جدًا.",
  },
  {
    name: "عبدالله خالد",
    grade: "الثالث الثانوي",
    comment: "أفضل مدرس رياضيات اتعاملت معاه.",
  },
  {
    name: "يوسف علي",
    grade: "الثاني الثانوي",
    comment: "الامتحانات قوية جدًا وبتشبه الامتحان الحقيقي.",
  },
];

export default function ReviewsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-10 text-3xl font-bold">
          آراء الطلاب
        </h2>

        <div className="grid gap-8 md:grid-cols-3">

          {reviews.map((review) => (
            <div
              key={review.name}
              className="rounded-3xl border p-8 shadow-sm hover:shadow-xl transition"
            >
              <div className="mb-4 flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="leading-8 text-slate-600">
                {review.comment}
              </p>

              <div className="mt-6 border-t pt-4">

                <h3 className="font-bold">
                  {review.name}
                </h3>

                <p className="text-sm text-slate-500">
                  {review.grade}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}