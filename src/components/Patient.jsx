import Crud from "./Crud";
import { aujourdhui, dateCourte } from "../api";
//import photo from "../images/patients.jpg";
import { useNavigate } from "react-router";

const sexes = ["Masculin", "Féminin"];

const colonnes = [
  { nom: "Nom", label: "Nom" },
  { nom: "Prenom", label: "Prénom" },
  { nom: "Sexe", label: "Sexe" },
  { nom: "Tel", label: "Tel" },
  { nom: "Adresse", label: "Adresse" },
  { nom: "Email", label: "Email" },
  { nom: "Date_enregistrement", label: "Enregistré le", afficher: (p) => dateCourte(p.Date_enregistrement) },
];

const champs = [
  { nom: "Nom", label: "Nom", requis: true },
  { nom: "Prenom", label: "Prénom", requis: true },
  { nom: "Sexe", label: "Sexe", options: sexes, requis: true },
  { nom: "Tel", label: "Téléphone", videNull: true},
  { nom: "Adresse", label: "Adresse" },
  { nom: "Email", label: "Email", type: "email", videNull: true },
  { nom: "Date_enregistrement", label: "Date d'enregistrement", type: "date", requis: true, defaut: aujourdhui },
];

function Patient({ apiUrl }) {
  const navigate = useNavigate();  
  return (
    <Crud
      image="photo-patients"
      titre="Patients"
      url={`${apiUrl}/patients`}
      cle={(p) => p.Id_Patient}
      colonnes={colonnes}
      champs={champs}
      actionsLigne={(p) => ( <button className="btn-edit" title="Nouvelle consultation"
        onClick={() => navigate("/consultations", { state: { nouveau: { Id_Patient: p.Id_Patient } } })}>🩺</button>
)}
      filtre={{ nom: "Sexe", label: "Sexe", options: sexes }}
    />
  );
}

export default Patient;
