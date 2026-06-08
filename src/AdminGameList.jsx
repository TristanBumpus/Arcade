import AdminGame from "./AdminGame";
import "./AdminGameList.css";
import { AnimatePresence, motion } from 'motion/react';

export default function AdminGameList({ game }) {
  return (
    <div className="AdminGameList">
      <AnimatePresence>
        {game.map((jeu) => (
          <AdminGame jeu={jeu} key={jeu.id} />
        ))}
      </AnimatePresence>
    </div>
  );
}
