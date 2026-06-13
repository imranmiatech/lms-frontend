// redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "../redux/hooks/baseApi";
import authReducer from "@/redux/features/auth/authSlice";
import courseFormReducer from "../redux/features/TeacherDashApi/Createcourse/courseFormSlice";

import {
  persistReducer,
  persistStore,
  PERSIST,
  REHYDRATE,
  PAUSE,
  FLUSH,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["token", "user"],
};

const courseFormPersistConfig = {
  key: "courseForm",
  storage,
};

import { persistReducer as pr } from "redux-persist";

const persistedAuth = persistReducer(authPersistConfig, authReducer);
const persistedCourseForm = pr(courseFormPersistConfig, courseFormReducer);

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    auth: persistedAuth,
    courseForm: persistedCourseForm,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [PERSIST, REHYDRATE, PAUSE, FLUSH, PURGE, REGISTER],
      },
    }).concat(baseApi.middleware),
});

export const persistor = persistStore(store);

export type AppRootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Add RootState as an alias for AppRootState for compatibility
export type RootState = AppRootState;