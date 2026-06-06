import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";
import { User, TAuth, LoginResponse } from "@/redux/types/auth.type";
import { authApi } from "./authApi";
import { AppRootState } from "@/redux/store";

interface DecodedToken {
  id: string;
  name: string;
  email: string;
  // backend may use uppercase or lowercase role strings; accept any string here
  role: string;
  exp: number;
  iat: number;
}

const initialState: TAuth = {
  user: null,
  token: null,
};

const normalizeRole = (r: unknown): User["role"] => {
  const s = (r || "").toString().toLowerCase();
  if (
    s === "admin" ||
    s === "student" ||
    s === "tutor"
  ) {
    return s as User["role"];
  }
  return "student";
};

const decodeToken = (token: string): User | null => {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    const rawRole = (decoded.role || "").toString();

    return {
      id: decoded.id,
      name: decoded.name,
      email: decoded.email,
      role: normalizeRole(rawRole),
    };
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = {
        ...action.payload.user,
        role: normalizeRole(action.payload.user.role),
      };
      state.token = action.payload.token;
      Cookies.set("token", action.payload.token, { expires: 1 });
    },
    logOut: (state) => {
      state.user = null;
      state.token = null;
      Cookies.remove("token");
      localStorage.removeItem("user");
    },
    loadUserFromToken: (state) => {
      const token = Cookies.get("token");
      if (token) {
        const user = decodeToken(token);
        if (user) {
          state.user = user;
          state.token = token;
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      authApi.endpoints.login.matchFulfilled,
      (state, { payload }: PayloadAction<any>) => {
        // Be defensive: backend may return different token field names or shapes.
        const maybeToken =
          payload?.accessToken || payload?.token || payload?.data?.accessToken || payload?.data?.token || payload?.access_token || payload?.data?.access_token;

        if (!maybeToken) {
          // No token found in response; do not crash, but log for debugging.
          console.warn("Login fulfilled but no access token found on payload:", payload);
          return;
        }

        const user = decodeToken(maybeToken);
        if (user) {
          state.user = user;
          state.token = maybeToken;
          Cookies.set("token", maybeToken, { expires: 1 });
          localStorage.setItem("user", JSON.stringify(user));
        }
      }
    );
    builder.addMatcher(
      authApi.endpoints.register.matchFulfilled,
      (state, { payload }) => {
        const userData = payload?.data || payload;
        if (userData) {
          const normalizedRole = normalizeRole(userData.role);
          // normalize fullName -> name for frontend User shape
          const name = userData.name ?? userData.fullName ?? "";
          state.user = {
            ...userData,
            name,
            role: normalizedRole,
          };
        }
      }
    );
  },
});

export const { setUser, logOut, loadUserFromToken } = authSlice.actions;
export default authSlice.reducer;

export const useCurrentToken = (state: AppRootState) => state.auth.token;
export const useCurrentUser = (state: AppRootState) => state.auth.user;
