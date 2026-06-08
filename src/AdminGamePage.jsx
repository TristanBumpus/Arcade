import { useState, useEffect } from "react";
import * as mJeu from "./firebase/jeu-modele";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import * as mAdmin from "./firebase/admin-modele";
import "./AdminGamePage.css";

export default function AdminGamePage() {
  const { utilisateur } = useAuth();

  if (utilisateur && utilisateur.estAdmin) {
    const { id } = useParams();
    const [jeu, setJeu] = useState(null);

    const [error, setError] = useState("");
    const [preview, setPreview] = useState("");

    useEffect(() => {
      return mJeu.observer(id, setJeu);
    }, [id]);

    if (!jeu) {
      return (
        <section className="AdminGameBage">
          <div className="barre-haut">
            <Link to="/admin" className="retour">
              ← Retour a Admin
            </Link>
          </div>
          <p>Chargement...</p>
        </section>
      );
    }

    async function onFileChange(e) {
      const file = e.target.files[0];
      const limit = 500 * 1024; // 500KB limit for Base64

      if (file && file.size > limit) {
        setError("L'image est trop lourde (Max 500KB)");
        return;
      }

      setError("");
      if (file) {
        const base64 = await mAdmin.handleUpload(file);
        setPreview(base64);
      }
    }

    return (
      <div className="AdminGamePage">
        <form
          action=""
          className="AdminGamePage"
          onSubmit={(event) => {
            event.preventDefault();
            mAdmin.modifyGame(
              Object.fromEntries(new FormData(event.target).entries()),
              jeu.id,
            );
          }}
        >
          <label htmlFor="title">Titre </label>
          <input
            type="text"
            name="title"
            id="title"
            defaultValue={jeu.nom}
            required
          />
          <label htmlFor="type">Type </label>
          <input
            type="text"
            name="type"
            id="type"
            defaultValue={jeu.type}
            required
          />
          <label htmlFor="date">Year </label>
          <input
            type="number"
            name="date"
            id="date"
            defaultValue={jeu.annee}
            required
          />
          <label htmlFor="desc">Synopsis </label>
          <textarea
            name="desc"
            id="desc"
            defaultValue={jeu.synopsis}
            required
          />
          <label htmlFor="personnes">Personnes(Sépart par une vergule) </label>
          <input
            type="text"
            name="personnes"
            id="personnes"
            defaultValue={jeu.personnes.join(", ")}
            required
          />
          <label htmlFor="tags">Mots Clef(Sépart par une vergule) </label>
          <input
            type="text"
            name="tags"
            id="tags"
            defaultValue={jeu.motsCles.join(", ")}
            required
          />
          <label htmlFor="img">Image(Change rien si l'image reste) </label>
          <input
            type="file"
            name="img"
            id="img"
            accept="image/*"
            onChange={onFileChange}
          />
          {preview ? (
            <img src={preview} />
          ) : (
            <span>Aucune nouvelle image sélectionnée</span>
          )}
          <input type="submit" />
        </form>
      </div>
    );
  } else {
    return <h3>Your not an admin</h3>;
  }
}
