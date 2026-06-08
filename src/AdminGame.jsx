import { Link } from "react-router-dom";
import "./AdminGame.css";
import { useState } from "react";
import AdminDeleteCheck from "./AdminDeleteCheck";
import { AnimatePresence, motion } from 'motion/react';

export default function AdminGame({ jeu }) {
  const [del, setDelete] = useState(false);

  return (
      <motion.div className="AdminGame" exit={{ opacity: 0, scale: 0 }}>
        <div className="zone-contenu">
          <h2>{jeu.nom}</h2>
          <p className="type">{jeu.type}</p>
          <p className="personnes">{jeu.personnes.join(" • ")}</p>
          <div className="mots-cles">
            {jeu.motsCles.map((mc) => (
              <span key={mc} className="mot-cle">
                {mc}
              </span>
            ))}
          </div>
        </div>
        <div className="zone-boutons">
          <Link to={"/admin/game/" + jeu.id} className="bouton">
            <p>Modifier</p>
          </Link>
          <button
            className="delete bouton"
            onClick={() => {
              setDelete(true);
            }}
          >
            Delete
          </button>
        </div>
        <div>
          <AnimatePresence>
            {del && <AdminDeleteCheck id={jeu.id} setDelete={setDelete} />}
          </AnimatePresence>
        </div>
      </motion.div>

  );
}
