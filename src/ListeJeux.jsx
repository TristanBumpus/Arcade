import "./ListeJeux.css";
import Jeu from "./Jeu";

function ListeJeux({ jeux }) {
  return (
    <section className="ListeJeux" aria-label="Liste des jeux">
      {jeux.map((jeu) => (
        <Jeu key={jeu.id} jeu={jeu} />
      ))}
    </section>
  );
}

export default ListeJeux;
