import { useState } from "react";
import "./StudentFrm.css";
function StudentForm(){
    const[nom, setNom] = useState("")
    const[prenom, setPrenom] = useState("")
    const[image,setImage] = useState("")

    return(<>

    <main>
    <div className="form"><center>
        <p><label><strong>Ajouter etudiant</strong></label></p>
        <p><label className="gg">nom:</label></p>
        <p><input id="nom" type="text" placeholder="donner votre nom" value={nom} onChange={(e)=> setNom(e.target.value)}></input></p>
        <p><label className="gg">prenom:</label></p>
        <p><input id="prenom" type="text" placeholder="donner votre prenom" value={prenom} onChange={(e)=>setPrenom(e.target.value)}></input></p>
        <p><label className="gg">Email:</label></p>
        <p><input id="email" type="email" placeholder="donner votre email"></input></p>
        <p><label className="gg">telephone</label></p>
        <input id="phone" type="number"></input>
        <p><label className="gg">filiere</label></p>
        <select>
            <option disabled defaultChecked>Choisir filiere</option>
            <option value="LCS"></option>
            <option value="IOT"></option>
            <option value="GLSI"></option>
            <option value="Cybersecurity"></option>
            <option value="admin"></option></select>
            <p><label className="gg">Annee etude</label></p>
        <p><input id="annee" type="number" ></input></p>
        <p><label className="gg">groupe</label></p>
        <p><input id="grp" type="number" ></input></p>
        <p><label className="gg">Ville</label></p>
        <p><input id="ville" type="number" ></input></p>
        <p><label className="gg">Image:</label></p>
        <p><input type="file" id="image" accept="image/*" value={image} onChange={(e)=>{const fiche =e.target.file[0];if(fiche){
           setImage(URL.createObjectURL(fiche)); 
        }}}></input></p>
        <p><input type="submit" value="envoyer"></input></p>
        <p><input type="reset" value="effacer"></input></p></center></div></main>

    </>)
}
export default StudentForm;