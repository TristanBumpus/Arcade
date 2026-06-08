import BarreControle from "./BarreControle";
import "./GalerieJeux.css";
import useSeo from "./hooks/useSeo";
import ListeJeux from "./ListeJeux";
import * as mGalerie from "./firebase/galerie-modele";
import { useEffect, useState } from "react";
import { filtrerEtTrierJeux } from "./code/util";

function GalerieJeux() {
  const [annee, setAnnee] = useState(new Date().getFullYear());
  const [jeux, setJeux] = useState([]);
  const [jeuxFiltres, setJeuFiltres] = useState([]);
  const [filtre, setFiltre] = useState("");
  const [tri, setTri] = useState("az-desc");

  useSeo({
    title: "Arcade TIM - Galerie des jeux",
    description:
      "Jeux développés par la cohorte de TIM " +
      annee +
      ". " +
      jeux.length +
      " jeux à découvrir !",
  });

  useEffect(() => {
    mGalerie.observer(annee, setJeux);
  }, [annee]);

  useEffect(
    () => setJeuFiltres(filtrerEtTrierJeux(jeux, filtre, tri)),
    [jeux, filtre, tri],
  );

  return (
    <main className="GalerieJeux">
      <BarreControle
        annee={annee}
        setAnnee={setAnnee}
        nbJeux={jeuxFiltres.length}
        filtre={filtre}
        setFiltre={setFiltre}
        tri={tri}
        setTri={setTri}
      />
      <ListeJeux jeux={jeuxFiltres} />
    </main>
  );
}
export default GalerieJeux;
