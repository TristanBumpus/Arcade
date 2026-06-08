import "./DetailJeu.css";
import ZoneCommentaires from "./ZoneCommentaires";
import ControleLikeJeu from "./ControleLikeJeu";
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import * as mJeu from "./firebase/jeu-modele";
import useSeo from "./hooks/useSeo";
import { useAuth } from "./context/AuthContext";

function DetailJeu() {
  const { id } = useParams();
  const [jeu, setJeu] = useState(null);
  const { utilisateur } = useAuth();

  useSeo({
    title: jeu ? jeu.nom + " - Arcade TIM" : "Arcade TIM",
    description: jeu ? jeu.synopsis : "Synopsis non disponible",
  });

  useEffect(() => {
    return mJeu.observer(id, setJeu);
  }, [id]);

  if (!jeu) {
    return (
      <section className="DetailJeu">
        <div className="barre-haut">
          <Link to="/" className="retour">
            ← Retour a la galerie
          </Link>
        </div>
        <p>Chargement...</p>
      </section>
    );
  }

  return (
    <section className="DetailJeu">
      <div className="barre-haut">
        <Link to="/" className="retour">
          ← Retour a la galerie
        </Link>
        {utilisateur && utilisateur.estAdmin && id && (
          <Link to={"/admin/game/" + id} className="bouton">
            Modifier le jeu
          </Link>
        )}
        <div className="actions-nav">
          <button type="button">Premier</button>
          <button type="button">Precedent</button>
          <button type="button">Suivant</button>
          <button type="button">Dernier</button>
        </div>
      </div>

      <div className="zone-grille">
        <article className="fiche-jeu">
          <img src={jeu.imageUrl.vignette} alt={jeu.nom} />
          <div className="contenu">
            <p className="type">{jeu.type}</p>
            <h2>{jeu.nom}</h2>
            <p className="annee">Cohorte {jeu.annee}</p>
            <p className="personnes">{jeu.personnes.join(" · ")}</p>
            <div className="mots-cles">
              {jeu.motsCles.map((motCle) => (
                <span key={motCle} className="mot-cle">
                  {motCle}
                </span>
              ))}
            </div>
            <p className="synopsis">{jeu.synopsis}</p>
            <ControleLikeJeu
              jeuId={id}
              plebiscites={jeu.plebiscites}
              variant="est-detail"
              boutonTexte="Aimer ce jeu"
              boutonAriaLabel="Aimer ce jeu"
              likesTexteComplet={true}
            />
          </div>
        </article>
        <ZoneCommentaires jeuId={id} />
      </div>
    </section>
  );
}

export default DetailJeu;
