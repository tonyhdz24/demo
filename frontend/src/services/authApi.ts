import { api } from "./axiosConfig";

// Response model returned by backend
interface LoginResponse {
  access_token: string;
  token_type: string;
  user: {
    id: string;
    email: string;
    full_name: string;
    role: string;
  };
}

// Registration payload (role only allowed if caller is ADMIN)
interface RegistrationData {
  email: string;
  full_name: string;
  password: string;
  role?: string;
}

// Storage keys (MUST MATCH fix pack)
const TOKEN_KEY = "auth_token";
const USER_KEY = "auth_user";

export const authApi = {
  ping: async () => (await api.get("/auth/ping")).data,

  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>("/auth/login", {
      email,
      password,
    });

    const { access_token, user } = response.data;

    localStorage.setItem(TOKEN_KEY, access_token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));

    api.defaults.headers.common["Authorization"] = `Bearer ${access_token}`;

    return response.data;
  },

  register: async (registrationData: RegistrationData) => {
    // Backend now enforces ADMIN-only role assignment
    const response = await api.post("/auth/register", registrationData);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    delete api.defaults.headers.common["Authorization"];
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  getCurrentUser: () => {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  getToken: (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
  },

  initAuth: () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
  },
};
