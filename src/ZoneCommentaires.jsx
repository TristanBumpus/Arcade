import Commentaire from "./Commentaire";
import "./ZoneCommentaires.css";
import { useEffect, useState } from "react";
import * as mCommentaire from "./firebase/commentaire-modele";
import { useAuth } from "./context/AuthContext";
import { afficherToastActionReservee } from "./code/toast";
import { AnimatePresence } from "framer-motion";

function ZoneCommentaires({ jeuId }) {
  const { utilisateur } = useAuth();
  const [commentaires, setCommentaires] = useState([]);
  const [texteCommentaire, setTexteCommentaire] = useState("");

  useEffect(() => {
    return mCommentaire.observer(jeuId, setCommentaires);
  }, [jeuId]);

  async function ajouterCommentaire(evenement) {
    evenement.preventDefault();
    if (!utilisateur) {
      afficherToastActionReservee("commenter");
      return;
    }

    await mCommentaire.ajouter(
      jeuId,
      utilisateur.uid,
      utilisateur.nom,
      texteCommentaire,
    );
    setTexteCommentaire("");
  }

  async function supprimerCommentaire(commentaire) {
    if (!utilisateur) return;
    if (commentaire.auteurId !== utilisateur.uid) return;

    await mCommentaire.supprimer(jeuId, commentaire.id);
  }

  async function voterCommentaire(commentaire, voteSouhaite) {
    if (!utilisateur) {
      afficherToastActionReservee("voter");
      return;
    }

    await mCommentaire.basculerVote(
      jeuId,
      commentaire.id,
      utilisateur.uid,
      voteSouhaite,
    );
  }

  return (
    <aside className="ZoneCommentaires">
      <h3>Commentaires</h3>

      <form className="formulaire" onSubmit={ajouterCommentaire}>
        <textarea
          rows="4"
          placeholder={
            utilisateur
              ? "Ecris ton commentaire..."
              : "Connecte-toi pour commenter."
          }
          value={texteCommentaire}
          onChange={(e) => setTexteCommentaire(e.target.value)}
        ></textarea>
        <button type="submit" disabled={!texteCommentaire.trim()}>
          Ajouter
        </button>
      </form>

      <div className="liste-commentaires">
        <AnimatePresence>
          {commentaires.length === 0 ? (
            <p>Aucun commentaire pour le moment.</p>
          ) : (
            commentaires.map((commentaire) => (
              <Commentaire
                key={commentaire.id}
                commentaire={commentaire}
                monVote={
                  utilisateur
                    ? (commentaire.votesParUtilisateur?.[utilisateur.uid] ?? 0)
                    : 0
                }
                peutSupprimer={
                  utilisateur ? commentaire.auteurId === utilisateur.uid : false
                }
                utilisateurConnecte={!!utilisateur}
                onSupprimer={() => supprimerCommentaire(commentaire)}
                onVoterPlus={() => voterCommentaire(commentaire, 1)}
                onVoterMoins={() => voterCommentaire(commentaire, -1)}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}

export default ZoneCommentaires;
