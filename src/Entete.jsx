import "./Entete.css";
import { connexion, deconnexion } from "./firebase/utilisateur-modele";
import { useAuth } from "./context/AuthContext";
import { afficherToastConnexion, afficherToastDeconnexion } from "./code/toast";
import AdminButton from "./adminButton";
import { Link, useParams } from "react-router-dom";

function Entete() {
  const { utilisateur } = useAuth();

  async function gererConnexion() {
    const infoUtilisateur = await connexion();
    afficherToastConnexion(infoUtilisateur.nom);
  }

  async function gererDeconnexion() {
    if (!utilisateur) return;

    const nomUtilisateur = utilisateur.nom;
    await deconnexion();
    afficherToastDeconnexion(nomUtilisateur);
  }

  return (
    <header className="Entete">
      <div className="bloc-marque">
        <p className="tag">4J4 · Projet jeu en equipe</p>
        <Link to="/">
          <h1>Arcade des jeux TIM</h1>
        </Link>
      </div>
      {utilisateur && utilisateur.estAdmin && <AdminButton></AdminButton>}
      <div className="zone-utilisateur">
        {utilisateur ? (
          <>
            <img
              className="avatar"
              src={utilisateur.avatar}
              alt="Avatar utilisateur"
            />
            <span className="nom-utilisateur">{utilisateur.nom}</span>
            <button
              onClick={gererDeconnexion}
              type="button"
              className="btn-secondaire"
            >
              Deconnexion
            </button>
          </>
        ) : (
          <button
            onClick={gererConnexion}
            type="button"
            className="btn-primaire"
          >
            Connexion avec Google
          </button>
        )}
      </div>
    </header>
  );
}
export default Entete;
