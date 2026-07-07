export default function StudentsTable() {
  const students = [
    {
      id: 1,
      name: "محمد أحمد",
      grade: "الثالث الثانوي",
      division: "علمي علوم",
      phone: "01012345678",
    },
    {
      id: 2,
      name: "أحمد علي",
      grade: "الثاني الثانوي",
      division: "علمي رياضة",
      phone: "01098765432",
    },
    {
      id: 3,
      name: "يوسف خالد",
      grade: "الأول الثانوي",
      division: "أدبي",
      phone: "01112345678",
    },
  ];

  return (
    <div className="mt-10 rounded-3xl bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-2xl font-bold">
        آخر الطلاب
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="p-3 text-right">الاسم</th>

            <th className="p-3 text-right">السنة</th>

            <th className="p-3 text-right">الشعبة</th>

            <th className="p-3 text-right">الهاتف</th>

          </tr>

        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student.id} className="border-b">

              <td className="p-3">{student.name}</td>

              <td className="p-3">{student.grade}</td>

              <td className="p-3">{student.division}</td>

              <td className="p-3">{student.phone}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}