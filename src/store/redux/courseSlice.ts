import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CourseType {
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

export interface CreateCourseType {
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

interface CourseState {
  listCourse: CourseType[];
}

const initialState: CourseState = {
  listCourse: [],
};

const courseSlice = createSlice({
  name: "course",
  initialState,

  reducers: {
    setCourses(state, action: PayloadAction<CourseType[]>) {
      state.listCourse = action.payload;
    },

    courseAdded(state, action: PayloadAction<CourseType>) {
      state.listCourse.push(action.payload);
    },

    courseUpdated(state, action: PayloadAction<CourseType>) {
      const index = state.listCourse.findIndex(
        (course) => course.id === action.payload.id
      );

      if (index !== -1) {
        state.listCourse[index] = action.payload;
      }
    },

    courseDeleted(state, action: PayloadAction<string>) {
      state.listCourse = state.listCourse.filter(
        (course) => course.id !== action.payload
      );
    },
  },
});

export const { setCourses, courseAdded, courseUpdated, courseDeleted } =
  courseSlice.actions;

export default courseSlice.reducer;
