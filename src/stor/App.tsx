import Link from "next/link";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";

export default function App() {
  return (
    <div>
      <nav className="p-4 bg-blue-600 text-white flex justify-between">
        <h1 className="font-bold text-lg">📘 TCAS69 Portfolio</h1>
        <div className="space-x-4">
          <Link href="/" className="hover:underline">สมัคร</Link>
          <Link href="/teacher" className="hover:underline">สำหรับอาจารย์</Link>
        </div>
      </nav>

      <main>
        <StudentForm />
        <StudentTable />
      </main>
    </div>
  );
}
