import { auth, authGoogle, bd, COLL_UTIL } from "./init";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { setDoc, doc, getDoc, serverTimestamp } from "firebase/firestore";

export async function connexion() {
  const infoUtil = await signInWithPopup(auth, authGoogle);
  return {
    uid: infoUtil.user.uid,
    nom: infoUtil.user.displayName ?? "utilisateur",
  };
}

export async function deconnexion() {
  signOut(auth);
}

export function observerEtatConnexion(mutateurUtilisateur) {
  const desabonnement = onAuthStateChanged(auth, async (utilisateur) => {
    let objetUtilisateur = null;
    if (utilisateur) {
      const refDoc = doc(bd, COLL_UTIL, utilisateur.uid);
      const currentData = await getDoc(refDoc);

      let donneesExistantes = {};
      if (currentData.exists()) {
        donneesExistantes = currentData.data();
      }

      objetUtilisateur = {
        uid: utilisateur.uid,
        nom: utilisateur.displayName,
        avatar: utilisateur.photoURL,
        courriel: utilisateur.email,
        dateCreation: donneesExistantes.dateCreation ?? serverTimestamp(),
        estAdmin: donneesExistantes.estAdmin ?? false,
      };
      const refDocUtilisateur = doc(bd, COLL_UTIL, utilisateur.uid);
      setDoc(refDocUtilisateur, objetUtilisateur, { merge: true });
    }

    // Appeler le mutateur setUtilisateur pour changer l'état de l'utilisateur connecté
    mutateurUtilisateur(objetUtilisateur);
  });

  // Valeur de retour importante pour le useEffect dans lequel cette fonction est appelée
  return desabonnement;
}

export async function checkIfAdmin(utilisateur) {
  if (!utilisateur) return null;

  try {
    // 1. Create a reference to the specific user document
    const refDoc = doc(bd, COLL_UTIL, utilisateur.uid);

    // 2. Fetch the document snapshot
    const snapshot = await getDoc(refDoc);

    // 3. Return the data if it exists
    if (snapshot.exists()) {
      return snapshot.data();
    } else {
      console.warn("No custom data found for user:", userId);
      return null;
    }
  } catch (erreur) {
    console.error("Error fetching user data:", erreur);
    throw erreur;
  }
}
