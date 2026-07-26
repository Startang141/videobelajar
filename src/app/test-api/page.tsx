"use client";

import api from "@/src/lib/axios";
import { courses } from "@/src/lib/dummyCourse";

const TestPage = () => {
  const handleSeedCourse = async () => {
    try {
      for (const course of courses) {
        const payload = {
          title: course.title,
          description: course.description,
          category: course.category,
          thumbImage: course.thumbImage,

          instructorName: course.instructor.name,
          instructorRole: course.instructor.role,
          instructorCompany: course.instructor.company,
          instructorImage: course.instructor.image,

          rating: course.rating,
          totalReviews: course.totalReviews,
          price: course.price,
        };

        const response = await api.post("/course", payload);

        console.log("Berhasil", response.data);
      }
      console.log("Semua dummy course berhasil diproses");
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <div>
      <button onClick={handleSeedCourse}>addData</button>
    </div>
  );
};

export default TestPage;
