"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

import { auth, db } from "@/lib/firebase";

import {
  signInWithEmailAndPassword,
} from "firebase/auth";

import {
  doc,
  getDoc,
} from "firebase/firestore";

export default function LoginPage() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogin(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      const email = `${phone}@smartcenter.com`;

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      const snap = await getDoc(
        doc(db, "students", userCredential.user.uid)
      );

      if (!snap.exists()) {
        alert("هذا الحساب غير موجود");
        return;
      }

      const data = snap.data();

      if (data.role === "admin") {
        router.push("/admin");
      } else if (data.role === "teacher") {
        router.push("/teacher");
      } else {
        router.push("/student");
      }

    } catch (error: any) {

      console.log(error);

      if (
        error.code === "auth/invalid-credential"
      ) {
        alert("رقم الموبايل أو كلمة المرور غير صحيحة");
      } else {
        alert(error.code);
      }

    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-5">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">

        <h1 className="text-center text-3xl font-bold text-blue-700">
          SMART CENTER
        </h1>

        <p className="mt-2 text-center text-gray-500">
          تسجيل الدخول
        </p>

        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-5">
                    <input
            type="tel"
            placeholder="رقم الموبايل"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border rounded-xl p-3 outline-none focus:border-blue-700"
            required
          />

          <div className="relative">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-xl p-3 pl-12 outline-none focus:border-blue-700"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? (
                <EyeOff size={22} />
              ) : (
                <Eye size={22} />
              )}
            </button>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 transition text-white py-3 rounded-xl font-bold disabled:opacity-60"
          >
            {loading
              ? "جاري تسجيل الدخول..."
              : "تسجيل الدخول"}
          </button>

        </form>

        <div className="mt-6 text-center">

          <span className="text-gray-600">
            ليس لديك حساب؟
          </span>

          <Link
            href="/register"
            className="text-blue-700 font-bold mr-2"
          >
            إنشاء حساب
          </Link>

        </div>

      </div>
          </main>
  );
}