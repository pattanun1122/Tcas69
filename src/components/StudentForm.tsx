"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { useStudentStore, Student } from "../store/studentStore";

type FormValues = {
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  school: string;
  gpa: string;
  skills?: string;
  reason?: string;
  image?: FileList;
  activities?: FileList;
  awards?: FileList;
  works?: FileList;
};

export default function StudentForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
  const addStudent = useStudentStore((state: import("../store/studentStore").StudentState) => state.addStudent);

  const toBase64 = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    const image = data.image?.[0] ? await toBase64(data.image[0]) : "";

    const fileListToBase64 = async (fl?: FileList) =>
      fl ? await Promise.all(Array.from(fl).map((f) => toBase64(f))) : [];

    const activities = await fileListToBase64(data.activities);
    const awards = await fileListToBase64(data.awards);
    const works = await fileListToBase64(data.works);

    const newStudent: Student = {
      id: Date.now(),
      firstName: data.firstName,
      lastName: data.lastName,
      address: data.address,
      phone: data.phone,
      school: data.school,
      gpa: parseFloat(data.gpa),
      skills: data.skills,
      reason: data.reason,
      image,
      activities,
      awards,
      works,
    };

    addStudent(newStudent);
    alert("สมัครเรียบร้อย!");
  };

  return (
    <div className="flex justify-center mt-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-xl p-6 w-full max-w-2xl space-y-4 text-gray-800"
      >
        <h2 className="text-2xl font-bold text-blue-600 text-center mb-4">
          สมัครเข้าระบบ TCAS69
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <input
              className="border rounded p-2 w-full text-gray-800"
              placeholder="ชื่อ"
              {...register("firstName", { required: true })}
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm">กรุณากรอกชื่อ</p>
            )}
          </div>
          <div>
            <input
              className="border rounded p-2 w-full text-gray-800"
              placeholder="นามสกุล"
              {...register("lastName", { required: true })}
            />
          </div>
        </div>

        <input
          className="border rounded p-2 w-full text-gray-800"
          placeholder="ที่อยู่"
          {...register("address", { required: true })}
        />
        <input
          className="border rounded p-2 w-full text-gray-800"
          placeholder="เบอร์โทรศัพท์"
          {...register("phone", { required: true, pattern: /^[0-9]{10}$/ })}
        />
        {errors.phone && (
          <p className="text-red-500 text-sm">เบอร์โทรศัพท์ไม่ถูกต้อง</p>
        )}

        <input
          className="border rounded p-2 w-full text-gray-800"
          placeholder="โรงเรียน"
          {...register("school", { required: true })}
        />
        <input
          className="border rounded p-2 w-full text-gray-800"
          type="number"
          step="0.01"
          placeholder="GPA"
          {...register("gpa", { required: true, min: 0, max: 4 })}
        />
        {errors.gpa && (
          <p className="text-red-500 text-sm">GPA ต้องอยู่ระหว่าง 0-4</p>
        )}

        <textarea
          className="border rounded p-2 w-full text-gray-800"
          placeholder="ทักษะ"
          {...register("skills")}
        />
        <textarea
          className="border rounded p-2 w-full text-gray-800"
          placeholder="เหตุผล"
          {...register("reason")}
        />

        <div className="space-y-2">
          <label className="block font-semibold text-gray-800">
            รูปประจำตัว
          </label>
          <input type="file" accept="image/*" {...register("image")} />
        </div>

        <div className="space-y-2">
          <label className="block font-semibold text-gray-800">กิจกรรม</label>
          <input
            type="file"
            accept="image/*"
            multiple
            {...register("activities")}
          />
        </div>

        <div className="space-y-2">
          <label className="block font-semibold text-gray-800">รางวัล</label>
          <input
            type="file"
            accept="image/*"
            multiple
            {...register("awards")}
          />
        </div>

        <div className="space-y-2">
          <label className="block font-semibold text-gray-800">ผลงาน</label>
          <input
            type="file"
            accept="image/*"
            multiple
            {...register("works")}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          สมัคร
        </button>
      </form>
    </div>
  );
}
