import { useEffect, useState } from "react";
import Crud from "./Crud";
import { api, dateCourte } from "../api";

const colonnes = [
  { nom: "no_consultation", label: "Consultation" },
  { nom: "patient", label: "Patient", afficher: (p) => `${p.Nom ?? ""} ${p.Prenom ?? ""}` },
  { nom: "Nom_Prenom_medecin", label: "Médecin" },
  { nom: "Diagnostique", label: "Diagnostic" },
  { nom: "prescription", label: "Prescription" },
  { nom: "Date_Consultation", label: "Date", afficher: (p) => dateCourte(p.Date_Consultation) },
];

function Prescription({ apiUrl }) {
  const [consultations, setConsultations] = useState([]);
  const url = `${apiUrl}/prescriptions`;

  useEffect(() => {
    api(`${apiUrl}/consultations`).then(setConsultations).catch(console.log);
  }, [apiUrl]);

  const options = consultations.map((c) => ({
    valeur: c.no_Consultation,
    texte: `No ${c.no_Consultation} - ${c.Nom} ${c.Prenom} (${dateCourte(c.Date_Consultation)})`,
  }));

  const champs = [
    { nom: "no_consultation", label: "Consultation", options, requis: true, nombre: true },
    { nom: "prescription", label: "Prescription", requis: true },
  ];

  // Une prescription n'a pas d'identifiant dans l'API :
  // on la désigne par (no_consultation + texte), envoyés dans le corps JSON.
  return (
    <Crud
      image="photo-prescriptions"
      titre="Prescriptions"
      url={url}
      cle={(p) => `${p.no_consultation}-${p.prescription}`}
      urlElement={() => url}
      corpsModif={(form, ancienne) => ({
        no_consultation: ancienne.no_consultation,
        ancienne_prescription: ancienne.prescription,
        prescription: form.prescription,
      })}
      corpsSuppr={(p) => ({
        no_consultation: p.no_consultation,
        prescription: p.prescription,
      })}
      colonnes={colonnes}
      champs={champs}
      filtre={{ nom: "no_consultation", label: "Consultation", options }}
    />
  );
}

export default Prescription;
