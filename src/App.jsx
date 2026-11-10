import "./App.css";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import StudentCard from "./components/StudentCard.jsx";
import Footer from "./components/Footer.jsx";
import studentImage from "./assets/student.jpg";
import { useState } from "react";
import StudentForm from "./components/StudentFrm.jsx";



function App() {
  
 
 const[etudiants,setEtudiants]=useState([
  {
    prenom: "Slim",
    nom: "Boubaker",
    email: "slimboubaker@gmail.com",
    telephone: "+216 99 999 999",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 2",
    ville: "Mahdia",
    image: studentImage,
},
  {
    prenom: "Sarra",
    nom: "Trabelsi",
    email: "sarra.trabelsi@gmail.com",
    telephone: "+216 22 345 678",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 1",
    ville: "Sousse",
    image: studentImage,
  },
  {
    // pas de ville -> "Non renseignée" (props par défaut)
    prenom: "Mariem",
    nom: "Khalfallah",
    email: "mariem.khalfallah@gmail.com",
    telephone: "+216 27 567 890",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 2",
    image: studentImage,
  }
 ])
function ajouterEtudiant(){
  const nouvelEtudiant={
    prenom:"Mahdi",
  nom:"ben khlifa",
  email:"Mahdibenkhalifa43@gmail.com",
  telephone:"55142718",
  filiere:"Génie Logiciel et Systèmes d'Information",
  anneeEtude:"2eme",
  groupe:"Glsi2",
  image: studentImage,
  }
  setEtudiants([...etudiants,nouvelEtudiant])
}
  
  
  return (
    <> 
      <Header/>
      <Navbar />
      <StudentForm></StudentForm>
      <div className="action" ><center> <button onClick={ajouterEtudiant} className="action1">ajouter un etudiant</button></center></div>
      <main className="container" id="etudiants">

        {etudiants.map((etudiant) => (
          <StudentCard
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
          /> 
        ))}
      </main>
      <Footer />
    </>
  );
}

export default App;