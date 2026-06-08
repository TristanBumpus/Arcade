import "./Appli.css";
import Entete from "./Entete";
import GalerieJeux from "./GalerieJeux";
import DetailJeu from "./DetailJeu";
import Pied2Page from "./Pied2Page";
import { Routes, Route } from "react-router-dom";
import useSeo from "./hooks/useSeo";
import AdminPage from "./AdminPage";
import AdminGamePage from "./AdminGamePage";
import NewGame from "./NewGame";

/************************************************/
/** Seulement pour remplir les données de test **/
/************************************************/
// import remplirCollectionJeux from "./scripts/donnees-test";
// remplirCollectionJeux();

function Appli() {
  useSeo({
    title: "Arcade TIM",
    description: "Collection des jeux réalisés en TIM depuis 2022",
  });

  return (
    <div className="Appli">
      <Entete />
      <Routes>
        <Route path="/" element={<GalerieJeux />} />
        <Route path="/jeu/:id" element={<DetailJeu />} />
        <Route path="/admin" element={<AdminPage />}></Route>
        <Route path="/admin/game/:id" element={<AdminGamePage />}></Route>
        <Route path="/admin/newgame" element={<NewGame />}></Route>
      </Routes>
      <Pied2Page />
    </div>
  );
}

export default Appli;
