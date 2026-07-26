"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
// import { courses } from "../lib/dummyCourse";
import courseService from "@/src/services/courseService";
import { toast } from "sonner";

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

interface CourseContextType {
  listCourse: CourseType[];
  addCourse: (newCourse: CreateCourseType) => void;
  deleteCourse: (id: string) => void;
  updateCourse: (updateCourse: CourseType) => void;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export const CourseProvider = ({ children }: { children: ReactNode }) => {
  const [listCourse, setListCourses] = useState<CourseType[]>([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await courseService.getAll();

        console.log("Course Dari Api", data);

        setListCourses(data);
      } catch (error) {
        console.log("Gagal", error);

        toast.error("Gagal mengambil data");
      }
    };

    void fetchCourses();
  }, []);

  const addCourse = async (newCourse: CreateCourseType) => {
    try {
      const createdCourse = await courseService.create(newCourse);

      setListCourses((prev) => [...prev, createdCourse]);
      toast.success("Berhasil Menambah Course");
    } catch (error) {
      console.error("Gagal menambahkan course", error);
      toast.error("Gagal Menambahkan Course");
    }
  };

  const updateCourse = async (updateCourse: CourseType) => {
    try {
      const updatedCourse = await courseService.update(updateCourse);

      setListCourses((prev) =>
        prev.map((course) =>
          course.id === updatedCourse.id ? updatedCourse : course
        )
      );

      toast.success("Course Berhasil diupdate");
    } catch (error) {
      console.log("Error", error);
      toast.error("Gagal Update Course");
    }
  };

  const deleteCourse = async (id: string) => {
    try {
      await courseService.delete(id);

      setListCourses((prev) => prev.filter((course) => course.id !== id));
      toast.success("Course Berhasil dihapus");
    } catch (error) {
      console.log("Error", error);
      toast.error("Gagal Menghapus Course");
    }
  };

  return (
    <CourseContext.Provider
      value={{ addCourse, deleteCourse, updateCourse, listCourse }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const useCourse = (): CourseContextType => {
  const context = useContext(CourseContext);

  if (!context) {
    throw new Error("useContext tidak bisa digunakan");
  }

  return context;
};
