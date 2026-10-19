import './App.css'
import './index.css'
const student="Mahdi"
const age="20"
const email="mahdibenkhalifa43@gmail.com"
const telephone="55142718"



function App() {
  return (
    <>
  <div class="main"><div className="student-card"><h1 className="fe">fiche d'etudiant</h1>
  <img src="borgar" calss="pfp"/>
  <div calss="owner">
  <p><strong>nom et prenom : </strong>{student}</p>
<p><strong>email:</strong>{email}</p>
<p><strong>telephone:</strong>{telephone}</p>
<p><strong>filiere:</strong>genie logiciel et systeme d'informatique</p>
<p><strrong>anne d'etude:</strrong>2</p>
<p><strong>groupe:</strong>GLSI2</p>
<p><strong>ville:</strong>mahdia</p>
<button class="btn">contactez</button></div></div>

  </div>
  </>
  )
}

export default App
