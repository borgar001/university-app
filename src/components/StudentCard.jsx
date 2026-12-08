import { useState } from "react";
import { Link } from "react-router-dom";
import "./StudentCard.css";

function StudentCard({
  id,
  prenom,
  nom,
  email,
  telephone,
  filiere,
  anneeEtude,
  groupe,
  ville,
  image,
  onModifier,
  onSupprimer,
}) {
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);
  // Valeur par défaut si la ville n'est pas renseignée
  const villeAffichee = ville || "Non renseignée";

  return (
    <div className="card">
      <img src={image} alt={`Photo de ${prenom} ${nom}`} />

      <h2>Fiche étudiant</h2>

      <p><strong>Nom & Prénom :</strong> {prenom} {nom}</p>
      {coordonneesVisibles && (
        <>
          <p><strong>Email :</strong> {email}</p>
          <p><strong>Tél :</strong> {telephone}</p>
        </>
      )}
      <p><strong>Filière :</strong> {filiere}</p>
      <p><strong>Année :</strong> {anneeEtude}</p>
      <p><strong>Groupe :</strong> {groupe}</p>
      <p><strong>Ville :</strong> {villeAffichee}</p>

      <div className="card-actions">
        <button
          type="button"
          className="btn1"
          onClick={() => setCoordonneesVisibles(!coordonneesVisibles)}
        >
          {coordonneesVisibles ? "Masquer les coordonnées" : "Afficher les coordonnées"}
        </button>
        <Link to={`/etudiants/${id}`} className="btn1 btn-link">Détails</Link>
        <button type="button" className="btn1" onClick={onModifier}>Modifier</button>
        <button type="button" className="btn1 btn-danger" onClick={onSupprimer}>Effacer</button>
      </div>
    </div>
  );
}

export default StudentCard;
