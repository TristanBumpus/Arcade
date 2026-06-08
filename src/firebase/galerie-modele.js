import { bd, COLL_JEUX } from "./init";
import { collection, onSnapshot, query, where } from "firebase/firestore";

export async function observer(annee, mutateurJeux) {
  return await onSnapshot(
    query(collection(bd, COLL_JEUX), where("annee", "==", annee)),
    (jeux) => {
      mutateurJeux(jeux.docs.map((jeu) => ({ id: jeu.id, ...jeu.data() })));
    },
  );
}
