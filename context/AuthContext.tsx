import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getCurrentUser,
  initializeUsers,
  LocalUser,
} from "@/services/authService";

const AuthContext = createContext<any>(null);

export function AuthProvider({
  children,
}: any) {

  const [user, setUser] =
    useState<LocalUser | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const initAuth = async () => {
      try {
        // Inicializar usuarios en la primera carga
        await initializeUsers();
        
        // Obtener usuario guardado
        const currentUser =
          await getCurrentUser();

        setUser(currentUser);
      } catch (error) {
        console.log(
          "Error inicializando auth:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    initAuth();

  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () =>
  useContext(AuthContext);