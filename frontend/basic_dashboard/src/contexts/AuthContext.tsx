
import { 
  createContext, 
  useContext, 
  useState,
  type ReactNode
} from "react";

type AuthContextType = {
  isAuthenticated: boolean,
  login: () => void,
  logout: () => void
};
const AuthContext = createContext<AuthContextType | undefined>(undefined); 

type AuthProviderProps = { children: ReactNode }
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  const value: AuthContextType = { isAuthenticated, login, logout };
  return (
    <AuthContext.Provider value={value}>
      { children }
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error("Auth ctx not being used in AuthContext.Provider")
  }
  return ctx
}

