import { Link } from "react-router-dom";
import "./Jeu.css";
import ControleLikeJeu from "./ControleLikeJeu";

function Jeu({ jeu }) {

  const hover = (evt) => {
    const zone = evt.currentTarget.querySelector(".zone-image");
    const zone2 = evt.currentTarget.querySelector(".zone-contenu-hover");
    zone2.style.top = zone.offsetHeight + "px";
  }

  return (
    <article className="Jeu"
      onMouseEnter={hover}
    >
      <ControleLikeJeu
        jeuId={jeu.id}
        plebiscites={jeu.plebiscites}
        variant="est-carte"
        boutonTexte="♥"
        boutonAriaLabel="Aimer ce jeu"
        likesTexteComplet={false}
      />
      <Link to={"/jeu/" + jeu.id} className="zone-image">
        <img src={jeu.imageUrl.vignette} alt={jeu.nom} />
      </Link>
      <div className="zone-contenu">
        <p className="type">{jeu.type}</p>
        <h2>
          <Link>{jeu.nom}</Link>
        </h2>
      </div>
      <div className="zone-contenu-hover">
        <p className="type">{jeu.type}</p>
        <h2>
          <Link to={"/jeu/" + jeu.id}>{jeu.nom}</Link>
        </h2>
        <p className="personnes">{jeu.personnes.join(" • ")}</p>
        <div className="mots-cles">
          {jeu.motsCles.map((mc) => (
            <span key={mc} className="mot-cle">
              {mc}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default Jeu;
