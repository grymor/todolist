import { ReactNode, useContext, useState, createContext } from "react";

type AuthContextType = {
    token: string | null;
    login: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));


    const login = async (email: string, password: string) => {
  const response = await fetch(`${process.env.REACT_APP_API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({  email, password }),
  });

  if (!response.ok) throw new Error("Login failed");

  const data = await response.json();
        localStorage.setItem("token", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);
  setToken(data.accessToken);
    };
    


    const logout = async () => {
  try {
    await fetch(`${process.env.REACT_APP_API}/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: localStorage.getItem("refreshToken") }),
    });
  } catch {
    
  } finally {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    setToken(null);
  }
};




  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth() {
  const ctx = useContext(AuthContext);
  if (ctx === null) throw new Error("useAuth має бути всередині <AuthProvider>");
  return ctx;
}