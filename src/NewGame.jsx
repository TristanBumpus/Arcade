import { useAuth } from "./context/AuthContext";
import * as mAdmin from "./firebase/admin-modele";
import { useState } from "react";
import "./AdminGamePage.css";

export default function NewGame() {
  const { utilisateur } = useAuth();

  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");

  if (utilisateur && utilisateur.estAdmin) {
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
      <div className="NewGame AdminGamePage">
        <form
          action=""
          className="AdminGamePage"
          onSubmit={(event) => {
            event.preventDefault();
            mAdmin.newGame(
              Object.fromEntries(new FormData(event.target).entries()),
            );
          }}
        >
          <label htmlFor="title">Titre </label>
          <input type="text" name="title" id="title" required />
          <label htmlFor="type">Type </label>
          <input type="text" name="type" id="type" required />
          <label htmlFor="date">Year </label>
          <input type="number" name="date" id="date" required />
          <label htmlFor="desc">Synopsis </label>
          <textarea name="desc" id="desc" />
          <label htmlFor="personnes">Personnes(Sépart par une vergule) </label>
          <input type="text" name="personnes" id="personnes" required />
          <label htmlFor="tags">Mots Clef(Sépart par une vergule) </label>
          <input type="text" name="tags" id="tags" required />
          <label htmlFor="img">Image(Change rien si l'image reste) </label>
          <input
            type="file"
            name="img"
            id="img"
            accept="image/*"
            required
            onChange={onFileChange}
          />
          {preview ? (
            <img src={preview} />
          ) : (
            <span>Aucune image sélectionnée</span>
          )}

          {error && <p style={{ color: "red" }}>{error}</p>}
          <input type="submit" />
        </form>
      </div>
    );
  } else {
    return <h3>Your not an admin</h3>;
  }
}
