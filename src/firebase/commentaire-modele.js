import { bd, COLL_JEUX } from "./init";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";

function compterVotes(votesParUtilisateur) {
  const votes = Object.values(votesParUtilisateur ?? {});
  return votes.reduce(
    (acc, vote) => {
      if (vote === 1) acc.jaime += 1;
      if (vote === -1) acc.jaimePas += 1;
      return acc;
    },
    { jaime: 0, jaimePas: 0 },
  );
}

function formatterDate(valeurDate) {
  if (!valeurDate) return "";

  // Firestore Timestamp expose toDate(); sinon on tente la valeur telle quelle.
  const dateJs =
    typeof valeurDate.toDate === "function"
      ? valeurDate.toDate()
      : new Date(valeurDate);
  if (Number.isNaN(dateJs.getTime())) return "";

  return dateJs.toLocaleString("fr-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function observer(jeuId, mutateurCommentaires) {
  const refCommentaires = collection(doc(bd, COLL_JEUX, jeuId), "commentaires");
  const requete = query(refCommentaires, orderBy("date", "desc"));

  return onSnapshot(requete, (resultat) => {
    const commentaires = resultat.docs.map((docCommentaire) => {
      const donnees = docCommentaire.data();
      const votesParUtilisateur = donnees.votesParUtilisateur ?? {};
      const votes = compterVotes(votesParUtilisateur);
      const jaime =
        Object.keys(votesParUtilisateur).length > 0
          ? votes.jaime
          : (donnees.jaime ?? 0);
      const jaimePas =
        Object.keys(votesParUtilisateur).length > 0
          ? votes.jaimePas
          : (donnees.jaimePas ?? 0);

      return {
        id: docCommentaire.id,
        auteur: donnees.auteur,
        auteurId: donnees.auteurId ?? null,
        date: formatterDate(donnees.date),
        texte: donnees.texte ?? "",
        votesParUtilisateur,
        jaime,
        jaimePas,
      };
    });

    mutateurCommentaires(commentaires);
  });
}

export async function ajouter(jeuId, auteurId, auteur, texte) {
  const texteNettoye = texte.trim();
  if (!texteNettoye) return;

  const refCommentaires = collection(doc(bd, COLL_JEUX, jeuId), "commentaires");
  await addDoc(refCommentaires, {
    auteur,
    auteurId,
    texte: texteNettoye,
    date: serverTimestamp(),
    votesParUtilisateur: {},
  });
}

export async function supprimer(jeuId, commentaireId) {
  await deleteDoc(doc(bd, COLL_JEUX, jeuId, "commentaires", commentaireId));
}

export async function basculerVote(jeuId, commentaireId, uid, voteSouhaite) {
  const refCommentaire = doc(
    bd,
    COLL_JEUX,
    jeuId,
    "commentaires",
    commentaireId,
  );

  await runTransaction(bd, async (transaction) => {
    const snap = await transaction.get(refCommentaire);
    if (!snap.exists()) return;

    const donnees = snap.data();
    const votesParUtilisateur = donnees.votesParUtilisateur ?? {};
    const voteActuel = votesParUtilisateur[uid] ?? 0;
    const prochainVote = voteActuel === voteSouhaite ? 0 : voteSouhaite;

    const champVote = `votesParUtilisateur.${uid}`;
    transaction.update(refCommentaire, {
      [champVote]: prochainVote,
    });
  });
}
