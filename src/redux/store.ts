// redux/store.ts
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { baseApi } from "../redux/hooks/baseApi";
import authReducer from "@/redux/features/auth/authSlice";
import courseFormReducer from "../redux/features/TeacherDashApi/Createcourse/courseFormSlice";
import { chatApi } from "./features/chat/chatApi";
import chatReducer from "./features/chat/chatSlice";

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

const persistedAuth = persistReducer(authPersistConfig, authReducer);
const persistedCourseForm = persistReducer(courseFormPersistConfig, courseFormReducer);

// Create a root reducer with proper typing
const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  [chatApi.reducerPath]: chatApi.reducer,
  auth: persistedAuth,
  courseForm: persistedCourseForm,
  chat: chatReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [PERSIST, REHYDRATE, PAUSE, FLUSH, PURGE, REGISTER],
      },
    }).concat(baseApi.middleware, chatApi.middleware),
});

export const persistor = persistStore(store);

// Export proper types
export type AppRootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Export RootState as an alias
export type RootState = AppRootState;