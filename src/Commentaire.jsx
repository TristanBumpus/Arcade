import './Commentaire.css'
import { motion } from 'motion/react';

function Commentaire({ commentaire, monVote, peutSupprimer, utilisateurConnecte, onVoterPlus, onVoterMoins, onSupprimer }) {

  return (
    <motion.article className="Commentaire" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }}>
      <div className="entete">
        <p className="auteur">{commentaire.auteur}</p>
        <p className="date">{commentaire.date}</p>
      </div>
      <p className="texte">
        {commentaire.texte}
      </p>
      <div className="actions">
        <button type="button" onClick={onVoterPlus}>👍 J'aime {commentaire.jaime}{monVote === 1 ? ' (toi)' : ''}</button>
        <button type="button" onClick={onVoterMoins}>👎 Je n'aime pas {commentaire.jaimePas}{monVote === -1 ? ' (toi)' : ''}</button>
        {peutSupprimer ? (
          <button type="button" onClick={onSupprimer} className="btn-supprimer">Supprimer</button>
        ) : null}
      </div>
    </motion.article>
  )
}

export default Commentaire