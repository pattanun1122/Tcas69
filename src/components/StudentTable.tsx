"use client";

import { useStudentStore } from "../store/studentStore";
import { useState } from "react";
import StudentDetail from "./StudentDetail";

export default function StudentTable() {
  const students = useStudentStore(
    (state: import("../store/studentStore").StudentState) => state.students
  );
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">รายชื่อนักเรียน</h2>
      <table className="w-full border-collapse shadow-lg rounded-lg overflow-hidden text-gray-800">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3 text-left font-semibold">ชื่อ</th>
            <th className="p-3 text-left font-semibold">นามสกุล</th>
            <th className="p-3 text-left font-semibold">GPA</th>
            <th className="p-3 font-semibold text-center">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {students.map(
            (s: import("../store/studentStore").Student, i: number) => (
              <tr
                key={s.id}
                className={`hover:bg-blue-50 ${
                  i % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <td className="p-3 font-medium">{s.firstName}</td>
                <td className="p-3 font-medium">{s.lastName}</td>
                <td className="p-3 font-medium">{s.gpa}</td>
                <td className="p-3 text-center">
                  <button
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-700 transition font-medium"
                    onClick={() => setSelected(s.id)}
                  >
                    ดูรายละเอียด
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>

      {selected && (
        <StudentDetail
          student={students.find((s) => s.id === selected)!}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
