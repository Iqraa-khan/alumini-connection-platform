import { create } from 'zustand';
import jwtDecode from 'jwt-decode';

type Role = 'admin' | 'student' | 'alumni' | 'mentor';

type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

type AuthState = {
  accessToken?: string;
  user?: User;
  isAuthenticated: boolean;
  setToken: (token?: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  setToken: (token) => {
    if (!token) return set({ accessToken: undefined, isAuthenticated: false, user: undefined });
    try {
      const payload: any = jwtDecode(token);
      set({ accessToken: token, isAuthenticated: true, user: { id: payload.userId, name: payload.name, email: payload.email, role: payload.role } });
    } catch {
      set({ accessToken: undefined, isAuthenticated: false, user: undefined });
    }
  },
  logout: () => set({ accessToken: undefined, isAuthenticated: false, user: undefined }),
}));
