import "./ControleLikeJeu.css";
import { useAuth } from "./context/AuthContext";
import * as mJeu from "./firebase/jeu-modele";
import { afficherToastActionReservee } from "./code/toast";

function ControleLikeJeu({
  jeuId,
  plebiscites,
  variant,
  boutonTexte,
  boutonAriaLabel,
  likesTexteComplet,
}) {
  const { utilisateur } = useAuth();
  const nombreLikes = plebiscites?.length ?? 0;
  const utilisateurADejaLike =
    plebiscites?.some((plb) => plb.idu === utilisateur?.uid) ?? false;

  function basculerAime() {
    if (!utilisateur) {
      afficherToastActionReservee("liker");
      return;
    }

    mJeu.basculerPlebiscite(
      jeuId,
      utilisateur.uid,
      utilisateur.nom,
      utilisateurADejaLike,
    );
  }

  return (
    <div
      className={`ControleLikeJeu ${variant ?? ""} ${utilisateurADejaLike ? "est-aime" : ""}`.trim()}
    >
      <button
        onClick={basculerAime}
        type="button"
        className={`btn-like ${utilisateurADejaLike ? "est-aime" : ""}`.trim()}
        aria-label={boutonAriaLabel ?? boutonTexte}
      >
        {boutonTexte}
      </button>
      <span>{likesTexteComplet ? `${nombreLikes} likes` : nombreLikes}</span>
    </div>
  );
}

export default ControleLikeJeu;
