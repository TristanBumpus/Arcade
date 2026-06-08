export function filtrerEtTrierJeux(tabJeux, texteFiltre, modeTri) {
  const filtre = texteFiltre.trim().toLowerCase()

  // A) Filtrer
  const jeuxFiltre = tabJeux.filter(jeu => {
    if(!filtre) {
      return true
    }

    // Construire une chaîne avec tous les mots contre lesquels je veux vérifier
    // le texte dans la variable filtre
    const contenu = [
      jeu.nom,
      jeu.type,
      ...(jeu.personnes || []),
      ...(jeu.motsCles || [])
    ]
      .join(" ")
      .toLowerCase();

    // Vérifier si filtre est dans contenu
    return contenu.includes(filtre)
  })

  // B. Trier
  const jeuxFiltreTri = jeuxFiltre.sort(fctsComparaison[modeTri])

  return jeuxFiltreTri
}

// Fonctions de comparaison pour le tri d'un tableau des jeux
const fctsComparaison = {
  "alea": (a, b) => Math.random() - 0.5,
  "az-asc": (a, b) => a.nom.localeCompare(b.nom, "fr"),
  "az-desc": (a, b) => b.nom.localeCompare(a.nom, "fr"),
  "aime-asc": (a, b) => a.plebiscites.length - b.plebiscites.length,
  "aime-desc": (a, b) => b.plebiscites.length - a.plebiscites.length,
}