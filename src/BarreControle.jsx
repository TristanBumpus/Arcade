import './BarreControle.css'

function BarreControle({
	annee, 
	setAnnee, 
	nbJeux, 
	filtre, 
	setFiltre,
	tri,
	setTri
}) {

	return (
		<section className="BarreControle">
			<div className="groupe">
				<label htmlFor="annee">Annee</label>
				<select 
					id="annee" 
					name="annee" 
					value={annee}
					onChange={evt=>setAnnee(Number(evt.target.value))}
				>
					<option>2026</option>
					<option>2025</option>
					<option>2024</option>
				</select>
			</div>

			<div className="groupe filtre">
				<label htmlFor="filtre">Filtrer par mots-cles</label>
				<input
					id="filtre"
					name="filtre"
					type="search"
					placeholder="Mots-clés..."
					value={filtre}
					onChange={evt => setFiltre(evt.target.value)}
				/>
			</div>

			<div className="groupe">
				<label htmlFor="tri">Tri</label>
				<select 
					id="tri" 
					name="tri" 
					value={tri} 
					onChange={evt => setTri(evt.target.value)}
				>
					<option value="alea">Aleatoire</option>
					<option value="az-asc">Alpha ascendant</option>
					<option value="az-desc">Alpha descendant</option>
					<option value="aime-asc">Aimes ascendant</option>
					<option value="aime-desc">Aimes descendant</option>
				</select>
			</div>

			<p className="resume">{nbJeux + (nbJeux > 1 ? ' jeux' : ' jeu')}</p>
		</section>
	)
}

export default BarreControle
