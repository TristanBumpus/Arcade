import { createContext, useContext, useEffect, useState } from "react";
import { observerEtatConnexion } from "../firebase/utilisateur-modele";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(null);

  useEffect(() => {
    return observerEtatConnexion(setUtilisateur);
  }, []);

  return (
    <AuthContext.Provider value={{ utilisateur, estConnecte: !!utilisateur }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
