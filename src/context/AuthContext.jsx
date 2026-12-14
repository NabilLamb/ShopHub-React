
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const email = localStorage.getItem("currentUserEmail");
    return email ? { email } : null;
  });

  const signUp = (username, email, password) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const existingUser = users.find((u) => u.email === email);

    if (existingUser) {
      return {
        success: false,
        error: "Email already exists",
      };
    }

    const newUser = { username, email, password };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUserEmail", email);

    setUser({ username, email });

    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const existingUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!existingUser) {
      return {
        success: false,
        error: "Invalid email or password",
      };
    }

    localStorage.setItem("currentUserEmail", email);

    setUser({
      username: existingUser.username,
      email: existingUser.email,
    });

    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("currentUserEmail");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signUp, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(){
  const context = useContext(AuthContext);

  return context;
}
