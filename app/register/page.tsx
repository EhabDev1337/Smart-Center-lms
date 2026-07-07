"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

import { auth, db } from "@/lib/firebase";

import {
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import {
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [parentPhone, setParentPhone] = useState("");

  const [grade, setGrade] = useState("");
  const [division, setDivision] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [agree, setAgree] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  async function handleRegister(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("كلمتا المرور غير متطابقتين");
      return;
    }

    if (!agree) {
      alert("يجب الموافقة على الشروط والأحكام");
      return;
    }

    if (
      (grade === "الصف الثاني الثانوي" ||
        grade === "الصف الثالث الثانوي") &&
      !division
    ) {
      alert("اختر الشعبة");
      return;
    }

    try {
      setLoading(true);

      const email = `${phone}@smartcenter.com`;

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await setDoc(
        doc(db, "students", userCredential.user.uid),
        {
          uid: userCredential.user.uid,

          fullName,

          phone,

          parentPhone,

          grade,

          division:
            grade === "الصف الثاني الثانوي" ||
            grade === "الصف الثالث الثانوي"
              ? division
              : "",

          role: "student",

          createdAt: serverTimestamp(),
        }
      );

      await signOut(auth);

      alert("تم إنشاء الحساب بنجاح");

      router.replace("/login");
    } catch (error: any) {
      console.log(error);

      if (error.code === "auth/email-already-in-use") {
        alert("رقم الموبايل مستخدم بالفعل");
      } else if (error.code === "auth/weak-password") {
        alert("كلمة المرور يجب ألا تقل عن 6 أحرف");
      } else {
        alert("حدث خطأ أثناء إنشاء الحساب");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-xl">

        <h1 className="text-center text-3xl font-bold text-blue-700">
          إنشاء حساب جديد
        </h1>

        <p className="mt-2 text-center text-gray-500">
          SMART CENTER LMS
        </p>

        <form
          onSubmit={handleRegister}
          className="mt-8 space-y-5"
        >
                    <input
            type="text"
            placeholder="الاسم الثلاثي"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border p-3 outline-none focus:border-blue-700"
            required
          />

          <input
            type="tel"
            placeholder="رقم الموبايل الشخصي"
            value={phone}
            onChange={(e) =>
              setPhone(
                e.target.value.replace(/\D/g, "").slice(0, 11)
              )
            }
            className="w-full rounded-xl border p-3 outline-none focus:border-blue-700"
            required
          />

          <input
            type="tel"
            placeholder="رقم موبايل ولي الأمر"
            value={parentPhone}
            onChange={(e) =>
              setParentPhone(
                e.target.value.replace(/\D/g, "").slice(0, 11)
              )
            }
            className="w-full rounded-xl border p-3 outline-none focus:border-blue-700"
            required
          />

          <select
            value={grade}
            onChange={(e) => {
              setGrade(e.target.value);
              setDivision("");
            }}
            className="w-full rounded-xl border p-3 outline-none focus:border-blue-700"
            required
          >
            <option value="">اختر السنة الدراسية</option>

            <option value="الصف الثالث الإعدادي">
              الصف الثالث الإعدادي
            </option>

            <option value="الصف الأول الثانوي">
              الصف الأول الثانوي
            </option>

            <option value="الصف الثاني الثانوي">
              الصف الثاني الثانوي
            </option>

            <option value="الصف الثالث الثانوي">
              الصف الثالث الثانوي
            </option>
          </select>

          {(grade === "الصف الثاني الثانوي" ||
            grade === "الصف الثالث الثانوي") && (
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              className="w-full rounded-xl border p-3 outline-none focus:border-blue-700"
              required
            >
              <option value="">اختر الشعبة</option>

              <option value="علمي علوم">
                علمي علوم
              </option>

              <option value="علمي رياضة">
                علمي رياضة
              </option>

              <option value="أدبي">
                أدبي
              </option>
            </select>
          )}

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border p-3 pl-12 outline-none focus:border-blue-700"
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? (
                <EyeOff size={22} />
              ) : (
                <Eye size={22} />
              )}
            </button>
          </div>

          <div className="relative">
            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              placeholder="تأكيد كلمة المرور"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              className="w-full rounded-xl border p-3 pl-12 outline-none focus:border-blue-700"
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showConfirmPassword ? (
                <EyeOff size={22} />
              ) : (
                <Eye size={22} />
              )}
            </button>
          </div>
                    <label className="flex items-center gap-3 text-sm text-gray-700">

            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="h-5 w-5"
            />

            <span>أوافق على الشروط والأحكام</span>

          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-700 py-3 font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "جاري إنشاء الحساب..."
              : "إنشاء الحساب"}
          </button>

        </form>

      </div>

    </main>
  );
}
              