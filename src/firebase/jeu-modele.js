import { bd, COLL_JEUX } from "./init";
import {
  arrayRemove,
  arrayUnion,
  doc,
  getDoc,
  onSnapshot,
  query,
  updateDoc,
} from "firebase/firestore";

export async function lireUn(id) {
  const snap = await getDoc(doc(bd, COLL_JEUX, id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export function observer(id, mutateurJeu) {
  return onSnapshot(query(doc(bd, COLL_JEUX, id)), (resultat) => {
    mutateurJeu({ id: resultat.id, ...resultat.data() });
  });
}

export async function basculerPlebiscite(id, idu, nomu, etatPlebiscite) {
  const refJeu = doc(bd, COLL_JEUX, id);
  const plebiscite = { idu, nomu };
  await updateDoc(refJeu, {
    plebiscites: etatPlebiscite
      ? arrayRemove(plebiscite)
      : arrayUnion(plebiscite),
  });
}
