import "./StudentCard.css";
import { useState } from "react";
function StudentCard(props) {
  const [cordonneeVisibles,setcordonneeVisibles ] = useState(false)
  // Props par défaut : valeur affichée si l'information n'est pas fournie
  const ville = props.ville || "Non renseignée";
function basculer(){
setcordonneeVisibles(!cordonneeVisibles);

}
  return (
    <div className="card">
      <img src={props.image} alt={`Photo de ${props.prenom} ${props.nom}`} />

      <h2>Fiche étudiant</h2>

      <p><strong>Nom & Prénom :</strong> {props.prenom} {props.nom}</p>
      {cordonneeVisibles&&(<>
      <p>Email:{props.email}</p>
      <p>tel:{props.telephone}</p>
      </>)}
      <p><strong>Filière :</strong> {props.filiere}</p>
      <p><strong>Année :</strong> {props.anneeEtude}</p>
      <p><strong>Groupe :</strong> {props.groupe}</p>
      <p><strong>Ville :</strong> {ville}</p> 
       <button onClick={basculer} className="btn1" >
       {cordonneeVisibles
       ?"Masquer les coordonnees"
      :"Afficher les coordonnees"}</button>
      <button className="btn1">effacer</button>
      <button className="btn1">modifier</button>
    </div>
  
  );
}

export default StudentCard;