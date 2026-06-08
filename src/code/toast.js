import { toast } from 'react-toastify'

const IDS = {
  connexion: 'toast-connexion',
  deconnexion: 'toast-deconnexion',
  reservee: 'toast-action-reservee'
}

export function afficherToastConnexion(nomUtilisateur) {
  toast.success(`Salut ${nomUtilisateur}`)
}

export function afficherToastDeconnexion(nomUtilisateur) {
  toast.info(`Au revoir ${nomUtilisateur}`)
}

export function afficherToastActionReservee(action) {
  if (toast.isActive(IDS.reservee)) return

  toast.warn(`Connectes-toi pour ${action}.`, {
    toastId: IDS.reservee
  })
}
