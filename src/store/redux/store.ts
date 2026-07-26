import { configureStore } from "@reduxjs/toolkit";

import courseReducer from "./courseSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      course: courseReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
