import { bd, COLL_JEUX } from '../firebase/init'
import jeux from '../data/jeux.json'
import { addDoc, collection, getDocs, limit, query } from 'firebase/firestore'

export default async function remplirCollectionJeux() {
  const coll = collection(bd, COLL_JEUX)
  
  // Pour éviter de dupliquer les données à chaque fois que ce script est exécuté, 
  // on vérifie d'abord s'il y a déjà des documents dans la collection...
  const resultat = await getDocs(query(coll, limit(1)))
  if (!resultat.empty) {
    return false
  }

  for (const jeu of jeux) {
    const {id, ...jeuSansId} = jeu
    await addDoc(coll, jeuSansId)
  }

  return true
}
