import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const DEMO_ACCOUNTS = [
  {
    id: 'admin-001',
    name: 'Admin Ajay',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    id: 'user-101',
    name: 'Normal User',
    email: 'user@example.com',
    password: 'user123',
    role: 'user',
  },
];

const STORAGE_KEY = 'role-routing-auth-user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(STORAGE_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = ({ email, password, role }) => {
    const foundUser = DEMO_ACCOUNTS.find(
      (account) =>
        account.email.toLowerCase() === email.toLowerCase() &&
        account.password === password &&
        account.role === role
    );

    if (!foundUser) {
      return { ok: false, message: 'Invalid email, password, or role.' };
    }

    const safeUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
    setUser(safeUser);

    return { ok: true, user: safeUser };
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      isAuthenticated: Boolean(user),
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
