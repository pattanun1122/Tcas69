"use client";

import { Student } from "../store/studentStore";

interface Props {
  student: Student;
  onClose: () => void;
}

export default function StudentDetail({ student, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg overflow-y-auto max-h-[85vh]">
        <h2 className="text-xl font-bold text-blue-600 mb-4">รายละเอียดนักเรียน</h2>

        {student.image && (
          <img src={student.image} alt="student" className="w-32 h-32 object-cover rounded-full mx-auto mb-4" />
        )}

        <div className="space-y-2">
          <p><b>ชื่อ:</b> {student.firstName} {student.lastName}</p>
          <p><b>ที่อยู่:</b> {student.address}</p>
          <p><b>เบอร์โทร:</b> {student.phone}</p>
          <p><b>โรงเรียน:</b> {student.school}</p>
          <p><b>GPA:</b> {student.gpa}</p>
          <p><b>ความสามารถพิเศษ:</b> {student.skills}</p>
          <p><b>เหตุผล:</b> {student.reason}</p>
        </div>

        <div className="mt-4">
          <b>กิจกรรม:</b>
          <div className="flex flex-wrap gap-2 mt-1">
            {student.activities.map((img: string, i: number) => (
              <img key={i} src={img} className="w-20 h-20 rounded-lg object-cover" />
            ))}
          </div>
        </div>

        <div className="mt-4">
          <b>รางวัล:</b>
          <div className="flex flex-wrap gap-2 mt-1">
            {student.awards.map((img: string, i: number) => (
              <img key={i} src={img} className="w-20 h-20 rounded-lg object-cover" />
            ))}
          </div>
        </div>

        <div className="mt-4">
          <b>ผลงาน:</b>
          <div className="flex flex-wrap gap-2 mt-1">
            {student.works.map((img: string, i: number) => (
              <img key={i} src={img} className="w-20 h-20 rounded-lg object-cover" />
            ))}
          </div>
        </div>

        <button
          className="mt-6 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
          onClick={onClose}
        >
          ปิด
        </button>
      </div>
    </div>
  );
}
