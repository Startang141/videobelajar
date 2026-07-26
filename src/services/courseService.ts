import api from "../lib/axios";

interface CourseType {
  id: string;
  title: string;
  description: string;
  category: string;
  thumbImage: string;

  instructorName: string;
  instructorRole: string;
  instructorCompany: string;
  instructorImage: string;

  rating: number;
  totalReviews: number;
  price: number;
}

interface CreateCourseType {
  title: string;
  description: string;
  category: string;
  thumbImage: string;

  instructorName: string;
  instructorRole: string;
  instructorCompany: string;
  instructorImage: string;

  rating: number;
  totalReviews: number;
  price: number;
}

const CourseService = {
  getAll: async () => {
    const response = await api.get("/course");

    return response.data;
  },
  create: async (newCourse: CreateCourseType) => {
    const response = await api.post("/course", newCourse);
    return response.data;
  },

  update: async (course: CourseType) => {
    const response = await api.put(`course/${course.id}`, course);
    return response.data;
  },
  delete: async (id: string) => {
    await api.delete(`course/${id}`);
  },
};

export default CourseService;
