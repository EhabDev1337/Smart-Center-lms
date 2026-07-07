export default function TeacherFilters() {
  return (
    <section className="bg-white py-8">

      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 lg:flex-row">

        <input
          type="text"
          placeholder="ابحث عن مدرس..."
          className="flex-1 rounded-xl border p-3"
        />

        <select className="rounded-xl border p-3">
          <option>كل الصفوف</option>
          <option>الثالث الإعدادي</option>
          <option>الأول الثانوي</option>
          <option>الثاني الثانوي</option>
          <option>الثالث الثانوي</option>
        </select>

        <select className="rounded-xl border p-3">
          <option>كل المواد</option>
          <option>رياضيات</option>
          <option>فيزياء</option>
          <option>كيمياء</option>
          <option>لغة عربية</option>
        </select>

        <select className="rounded-xl border p-3">
          <option>الأعلى تقييماً</option>
          <option>الأكثر طلاباً</option>
          <option>الأقل سعراً</option>
        </select>

      </div>

    </section>
  );
}