import { useState, useContext } from "react";
import "./Etudiants.css";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard.jsx";
import StudentForm from "../components/StudentForm.jsx";

function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const { etudiants, setEtudiants } = useContext(StudentContext);
  const [aModifier, setAModifier] = useState(null);
  const [formVisible, setFormVisible] = useState(false);

  // Ajouter un étudiant
  function ajouterEtudiant(nouvelEtudiant) {
    setEtudiants((anciens) => {
      const nextId = anciens.reduce((max, e) => Math.max(max, e.id), 0) + 1;
      return [...anciens, { ...nouvelEtudiant, id: nextId }];
    });
  }

  // Modifier un étudiant
  function modifierEtudiant(etudiantModifie) {
    setEtudiants((anciens) =>
      anciens.map((e) => (e.id === etudiantModifie.id ? etudiantModifie : e)),
    );
  }

  // Supprimer un étudiant
  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
  }

  const terme = recherche.trim().toLowerCase();
  const resultats = etudiants.filter((e) =>
    [e.prenom, e.nom, `${e.prenom} ${e.nom}`, e.email, e.filiere, e.groupe, e.ville]
      .filter(Boolean)
      .some((champ) => champ.toLowerCase().includes(terme)),
  );

  function ouvrirAjout() {
    setAModifier(null);
    setFormVisible(true);
  }

  function ouvrirModification(etudiant) {
    setAModifier(etudiant);
    setFormVisible(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function fermerFormulaire() {
    setAModifier(null);
    setFormVisible(false);
  }

  function handleSubmit(donnees) {
    if (aModifier) {
      modifierEtudiant({ ...donnees, id: aModifier.id });
    } else {
      ajouterEtudiant(donnees);
    }
    fermerFormulaire();
  }

  function handleSupprimer(etudiant) {
    if (window.confirm(`Supprimer ${etudiant.prenom} ${etudiant.nom} ?`)) {
      supprimerEtudiant(etudiant.id);
      if (aModifier && aModifier.id === etudiant.id) fermerFormulaire();
    }
  }

  return (
    <>
      <div className="toolbar">
        <input
          type="search"
          className="searchbar"
          placeholder="Rechercher un étudiant (nom, email, filière, groupe, ville)..."
          aria-label="Rechercher un étudiant"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button type="button" className="action1" onClick={ouvrirAjout}>
          Ajouter un étudiant
        </button>
      </div>

      {formVisible && (
        <StudentForm
          key={aModifier ? aModifier.id : "nouveau"}
          etudiant={aModifier}
          onSubmit={handleSubmit}
          onAnnuler={fermerFormulaire}
        />
      )}

      <main className="container" id="etudiants">
        {resultats.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            {...etudiant}
            onModifier={() => ouvrirModification(etudiant)}
            onSupprimer={() => handleSupprimer(etudiant)}
          />
        ))}
      </main>

      {resultats.length === 0 && (
        <p className="no-result">
          {etudiants.length === 0
            ? "Aucun étudiant. Cliquez sur « Ajouter un étudiant »."
            : `Aucun étudiant ne correspond à « ${recherche} ».`}
        </p>
      )}
    </>
  );
}

export default Etudiants;
