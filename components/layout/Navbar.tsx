import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        {/* Logo */}
        <div>
          <h1 className="text-3xl font-extrabold text-blue-600">
            Smart Center
          </h1>

          <p className="text-sm text-gray-500">
            Learn Smarter
          </p>
        </div>

        {/* Menu */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-700">

          <Link href="/" className="hover:text-blue-600 transition">
            الرئيسية
          </Link>

          <Link href="/subjects" className="hover:text-blue-600 transition">
            المواد
          </Link>

          <Link href="/teachers" className="hover:text-blue-600 transition">
            المدرسين
          </Link>

          <Link href="/exams" className="hover:text-blue-600 transition">
            الامتحانات
          </Link>

          <Link href="/contact" className="hover:text-blue-600 transition">
            تواصل معنا
          </Link>

        </nav>

        {/* Buttons */}
        <div className="flex gap-3">

          <Link
            href="/register"
            className="rounded-lg border border-blue-600 px-5 py-2 text-blue-600 transition hover:bg-blue-50"
          >
            إنشاء حساب
          </Link>

          <Link
            href="/login"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
          >
            تسجيل الدخول
          </Link>

        </div>

      </div>
    </header>
  );
}