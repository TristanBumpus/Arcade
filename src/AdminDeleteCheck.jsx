import * as mAdmin from "./firebase/admin-modele";
import "./AdminDeleteCheck.css";
import { motion } from 'motion/react';

export default function AdminDeleteCheck({ id, setDelete }) {
  return (
    <motion.div className="AdminDeleteCheck" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }}>
      <button
        className="bouton"
        onClick={() => {
          mAdmin.deleteGame(id);
        }}
      >
        Confirmer
      </button>
      <button
        className="bouton"
        onClick={() => {
          setDelete(false);
        }}
      >
        Annuler
      </button>
    </motion.div>
  );
}
