import { api } from "./axiosConfig";

// export const authApi = {
//   ping: async () => (await api.get("/auth/ping")).data,
// };

// Define interface for login response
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

// Define interface for registration data
interface RegistrationData {
  email: string;
  full_name: string;
  password: string;
  role?: string;
}

// Auth storage keys
const TOKEN_KEY = "auth_token";
const USER_DATA_KEY = "user_data";

export const authApi = {
  ping: async () => (await api.get("/auth/ping")).data,

  login: async (email: string, password: string): Promise<LoginResponse> => {
    try {
      const response = await api.post<LoginResponse>("/auth/login", {
        email,
        password,
      });

      const { access_token, user } = response.data;

      // SECURITY WARNING:
      // Storing sensitive tokens in localStorage makes them vulnerable to XSS attacks.
      // Consider using httpOnly cookies for token storage in production environments.
      // If you must use localStorage, ensure you have strong XSS protections in place.
      // See: https://owasp.org/www-community/HttpOnly
      localStorage.setItem(TOKEN_KEY, access_token);
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(user));

      // Set authorization header for future requests
      api.defaults.headers.common["Authorization"] = `Bearer ${access_token}`;

      return response.data;
    } catch (error) {
      console.error("login failed: ", error);
      throw error;
    }
  },
  // Register function - creates a new user account
  register: async (registrationData: RegistrationData) => {
    try {
      // ? Make sure this matches with backend
      const response = await api.post("/auth/register", registrationData);
      return response.data;
    } catch (error) {
      console.error("Registration failed:", error);
      throw error;
    }
  },

  // Logout function - clears the token
  logout: () => {
    // Remove token and user data from localStorage
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_DATA_KEY);

    // Remove authorization header
    delete api.defaults.headers.common["Authorization"];
  },

  // Check if user is currently authenticated
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  // Get current user data
  getCurrentUser: ()=>{
    const userData = localStorage.getItem(USER_DATA_KEY);
    if (!userData) return null;
    try {
      return JSON.parse(userData);
    } catch (e) {
      console.error("Failed to parse user data from localStorage:", e);
      return null;
    }
  },

  // Get the auth token
  getToken: (): string | null =>{
    return localStorage.getItem(TOKEN_KEY);
  },

  // Init auth state from local storage
  initAuth: ()=>{
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
  }
};
