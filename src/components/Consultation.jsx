import { useEffect, useState } from "react";
import Crud from "./Crud";
import { api, aujourdhui, dateCourte } from "../api";
import { useNavigate } from "react-router";

const colonnes = [
  { nom: "no_Consultation", label: "No" },
  { nom: "patient", label: "Patient", afficher: (c) => `${c.Nom ?? ""} ${c.Prenom ?? ""}` },
  { nom: "Nom_Prenom_medecin", label: "Médecin" },
  { nom: "Telephone", label: "Tel médecin" },
  { nom: "Poids", label: "Poids (kg)" },
  { nom: "Taille_cm", label: "Taille (cm)" },
  { nom: "Diagnostique", label: "Diagnostic" },
  { nom: "Date_Consultation", label: "Date", afficher: (c) => dateCourte(c.Date_Consultation) },
];

function Consultation({ apiUrl }) {
  const [patients, setPatients] = useState([]);
  const navigate = useNavigate();   

  // Liste des patients pour les menus déroulants
  useEffect(() => {
    api(`${apiUrl}/patients`).then(setPatients).catch(console.log);
  }, [apiUrl]);

  const options = patients.map((p) => ({
    valeur: p.Id_Patient,
    texte: `${p.Nom} ${p.Prenom}`,
  }));

  const champs = [
    { nom: "Id_Patient", label: "Patient", options, requis: true, nombre: true },
    { nom: "Nom_Prenom_medecin", label: "Nom du médecin", requis: true },
    { nom: "Telephone", label: "Téléphone du médecin" },
    { nom: "Poids", label: "Poids (kg)", type: "number", nombre: true },
    { nom: "Taille_cm", label: "Taille (cm)", type: "number", nombre: true },
    { nom: "Diagnostique", label: "Diagnostic", requis: true },
    { nom: "Date_Consultation", label: "Date", type: "date", requis: true, defaut: aujourdhui },
  ];

  return (
    <Crud
      image="photo-consultations"
      titre="Consultations"
      url={`${apiUrl}/consultations`}
      cle={(c) => c.no_Consultation}
      colonnes={colonnes}
      champs={champs}
      actionsLigne={(c) => ( <button className="btn-edit" title="Nouvelle prescription"
        onClick={() => navigate("/prescriptions", { state: { nouveau: { no_consultation: c.no_Consultation } } })}>💊</button> )}
      filtre={{ nom: "Id_Patient", label: "Patient", options }}
    />
  );
}

export default Consultation;
