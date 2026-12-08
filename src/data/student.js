import studentImage from "../assets/student.jpg"
export const initialEtudiants=[
    {
        id:1,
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
        id:2,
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
        id:3,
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
]