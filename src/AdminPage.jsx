import { useAuth } from "./context/AuthContext";
import NewGame from "./NewGame";
import BarreControle from "./BarreControle";
import { useState, useEffect } from "react";
import * as mGalerie from "./firebase/galerie-modele";
import { filtrerEtTrierJeux } from "./code/util";
import AdminGameList from "./AdminGameList";
import { Link } from "react-router-dom";
import "./AdminPage.css";


export default function AdminPage() {
  const { utilisateur } = useAuth();

  const [annee, setAnnee] = useState(new Date().getFullYear());
  const [jeux, setJeux] = useState([]);
  const [jeuxFiltres, setJeuFiltres] = useState([]);
  const [filtre, setFiltre] = useState("");
  const [tri, setTri] = useState("az-desc");

  useEffect(() => {
    mGalerie.observer(annee, setJeux);
  }, [annee]);

  useEffect(
    () => setJeuFiltres(filtrerEtTrierJeux(jeux, filtre, tri)),
    [jeux, filtre, tri],
  );

  return (
    <div className="AdminPage">
      {utilisateur ? (
        utilisateur.estAdmin ? (
          <div>
            <p>{"Bonjour " + utilisateur.nom}</p>
            <div className="ajouter-jeu">
              <Link to={"/admin/newgame"} className="bouton">
                +
              </Link>
              Ajouter un jeu
            </div>
            <BarreControle
              annee={annee}
              setAnnee={setAnnee}
              nbJeux={jeuxFiltres.length}
              filtre={filtre}
              setFiltre={setFiltre}
              tri={tri}
              setTri={setTri}
            />
            <AdminGameList game={jeuxFiltres} />
            {/* <NewGame></NewGame> */}
          </div>
        ) : (
          <p>Tes pas un admin</p>
        )
      ) : (
        <p>Tes pas un admin</p>
      )}
    </div>
  );
}
