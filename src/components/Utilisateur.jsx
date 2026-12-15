import Crud from "./Crud";

const roles = ["Administrateur", "Medecin", "Secretaire"];

const colonnes = [
  { nom: "nomUtilisateur", label: "Nom d'utilisateur" },
  { nom: "role", label: "Rôle" },
];

const champs = [
  { nom: "nomUtilisateur", label: "Nom d'utilisateur", requis: true },
  { nom: "motPasse", label: "Mot de passe (vide = inchangé en modification)", type: "password", requisAjout: true },
  { nom: "role", label: "Rôle", options: roles, requis: true },
];

function Utilisateur({ apiUrl }) {
  return (
    <Crud
      image="photo-utilisateurs"
      titre="Utilisateurs"
      url={`${apiUrl}/utilisateurs`}
      cle={(u) => u.Id_Utilisateur}
      colonnes={colonnes}
      champs={champs}
      filtre={{ nom: "role", label: "Rôle", options: roles }}
    />
  );
}

export default Utilisateur;
