export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white">

      <div className="mx-auto max-w-7xl px-6 py-24">

        <div className="max-w-3xl">

          <span className="rounded-full bg-white/20 px-4 py-2 text-sm">
            🚀 منصة تعليمية متكاملة
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight">
            تعلم مع أفضل المدرسين
            <br />
            في مكان واحد
          </h1>

          <p className="mt-6 text-lg text-blue-100 leading-8">
            اختر صفك الدراسي، وابحث عن أفضل المدرسين،
            واشترك في الكورسات بكل سهولة.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <input
              type="text"
              placeholder="ابحث عن مدرس أو مادة..."
              className="w-full rounded-2xl bg-white px-5 py-4 text-black outline-none"
            />

            <button className="rounded-2xl bg-orange-500 px-8 py-4 font-bold transition hover:bg-orange-600">
              بحث
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}