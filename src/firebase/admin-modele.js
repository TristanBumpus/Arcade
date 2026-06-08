import { bd, COLL_JEUX } from "./init";
import {
  collection,
  deleteDoc,
  doc,
  setDoc,
  updateDoc,
} from "firebase/firestore";

export async function newGame(data) {
  console.log(data.img.type);
  const img = await handleUpload(data.img);
  await setDoc(doc(collection(bd, COLL_JEUX)), {
    annee: Number(data.date),
    motsCles: data.tags.replaceAll(", ", ",").split(","),
    nom: data.title,
    personnes: data.personnes.replaceAll(", ", ",").split(","),
    synopsis: data.desc,
    type: data.type,
    imageUrl: { vignette: img },
  });
}

export async function modifyGame(data, id) {
  const updatedData = {
    annee: Number(data.date),
    motsCles: data.tags.replaceAll(", ", ",").split(","),
    nom: data.title,
    personnes: data.personnes.replaceAll(", ", ",").split(","),
    plebiscites: [],
    synopsis: data.desc,
    type: data.type,
  };

  if (data.img && data.img.size > 0) {
    const img = await handleUpload(data.img);
    updatedData.imageUrl = { vignette: img };
  }

  const docRef = doc(bd, COLL_JEUX, id);

  await updateDoc(docRef, updatedData, { merge: true });
}

const convertToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

export const handleUpload = async (img) => {
  const base64 = await convertToBase64(img);
  return base64;
};

export async function deleteGame(id) {
  const docRef = doc(bd, COLL_JEUX, id);

  await deleteDoc(docRef);
}
