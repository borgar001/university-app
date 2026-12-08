import { useState } from "react";
import studentImage from "../assets/student.jpg";
import "./StudentForm.css";

const FILIERES = [
  "Génie Logiciel et Systèmes d'Information",
  "Licence Computer Science (LCS)",
  "Internet des Objets (IOT)",
  "Cybersécurité",
  "Administration",
];
const ANNEES = ["1ère année", "2ème année", "3ème année"];

const VIDE = {
  prenom: "",
  nom: "",
  email: "",
  telephone: "",
  filiere: "",
  anneeEtude: "",
  groupe: "",
  ville: "",
  image: "",
};

// Formulaire utilisé pour AJOUTER (etudiant = null) et MODIFIER (etudiant = objet).
// Le parent doit lui donner une `key` différente pour chaque étudiant édité.
function StudentForm({ etudiant = null, onSubmit, onAnnuler }) {
  const [values, setValues] = useState(etudiant ? { ...VIDE, ...etudiant } : VIDE);
  const [erreur, setErreur] = useState("");
  const modeModification = etudiant !== null;

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  }

  function handleImage(e) {
    const fichier = e.target.files[0];
    if (!fichier) return;
    const lecteur = new FileReader();
    lecteur.onload = () => setValues((v) => ({ ...v, image: lecteur.result }));
    lecteur.readAsDataURL(fichier);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nettoye = {
      ...values,
      prenom: values.prenom.trim(),
      nom: values.nom.trim(),
      email: values.email.trim(),
      telephone: values.telephone.trim(),
      groupe: values.groupe.trim(),
      ville: values.ville.trim(),
    };
    if (!nettoye.prenom || !nettoye.nom) {
      setErreur("Le nom et le prénom sont obligatoires.");
      return;
    }
    if (!/^[+\d\s]{8,}$/.test(nettoye.telephone)) {
      setErreur("Le téléphone doit contenir au moins 8 chiffres.");
      return;
    }
    setErreur("");
    onSubmit({ ...nettoye, image: nettoye.image || studentImage });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>{modeModification ? "Modifier l'étudiant" : "Ajouter un étudiant"}</h3>

      <div className="form-field">
        <label className="gg" htmlFor="nom">Nom</label>
        <input id="nom" name="nom" type="text" placeholder="Donner le nom" value={values.nom} onChange={handleChange} required />
      </div>
      <div className="form-field">
        <label className="gg" htmlFor="prenom">Prénom</label>
        <input id="prenom" name="prenom" type="text" placeholder="Donner le prénom" value={values.prenom} onChange={handleChange} required />
      </div>
      <div className="form-field">
        <label className="gg" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="Donner l'email" value={values.email} onChange={handleChange} required />
      </div>
      <div className="form-field">
        <label className="gg" htmlFor="telephone">Téléphone</label>
        <input id="telephone" name="telephone" type="tel" placeholder="+216 99 999 999" value={values.telephone} onChange={handleChange} required />
      </div>
      <div className="form-field">
        <label className="gg" htmlFor="filiere">Filière</label>
        <select id="filiere" name="filiere" value={values.filiere} onChange={handleChange} required>
          <option value="" disabled>Choisir une filière</option>
          {FILIERES.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
          {/* garde une valeur existante qui ne serait pas dans la liste */}
          {values.filiere && !FILIERES.includes(values.filiere) && (
            <option value={values.filiere}>{values.filiere}</option>
          )}
        </select>
      </div>
      <div className="form-field">
        <label className="gg" htmlFor="anneeEtude">Année d'étude</label>
        <select id="anneeEtude" name="anneeEtude" value={values.anneeEtude} onChange={handleChange} required>
          <option value="" disabled>Choisir l'année</option>
          {ANNEES.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
          {values.anneeEtude && !ANNEES.includes(values.anneeEtude) && (
            <option value={values.anneeEtude}>{values.anneeEtude}</option>
          )}
        </select>
      </div>
      <div className="form-field">
        <label className="gg" htmlFor="groupe">Groupe</label>
        <input id="groupe" name="groupe" type="text" placeholder="GLSI 2" value={values.groupe} onChange={handleChange} required />
      </div>
      <div className="form-field">
        <label className="gg" htmlFor="ville">Ville (facultatif)</label>
        <input id="ville" name="ville" type="text" placeholder="Monastir" value={values.ville} onChange={handleChange} />
      </div>
      <div className="form-field">
        <label className="gg" htmlFor="image">Image</label>
        <input id="image" type="file" accept="image/*" onChange={handleImage} />
        {values.image && <img className="form-preview" src={values.image} alt="Aperçu" />}
      </div>

      {erreur && <p className="form-error">{erreur}</p>}

      <div className="form-actions">
        <button type="submit" className="btn1">{modeModification ? "Enregistrer" : "Ajouter"}</button>
        <button type="button" className="btn1" onClick={onAnnuler}>Annuler</button>
      </div>
    </form>
  );
}

export default StudentForm;
