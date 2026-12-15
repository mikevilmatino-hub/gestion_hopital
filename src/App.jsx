import { useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import "./App.css";
import Layout from "./components/Layout";
import Login from "./components/Login";
import Patient from "./components/Patient";
import Consultation from "./components/Consultation";
import Prescription from "./components/Prescription";
import Utilisateur from "./components/Utilisateur";

const apiUrl = "http://localhost:3000/api";

function App() {
  // On relit l'utilisateur enregistré pour rester connecté après un rechargement
  const [utilisateur, setUtilisateur] = useState(() =>
    JSON.parse(localStorage.getItem("utilisateur"))
  );

  function connexion(u) {
    localStorage.setItem("utilisateur", JSON.stringify(u));
    setUtilisateur(u);
  }

  function deconnexion() {
    localStorage.removeItem("utilisateur");
    setUtilisateur(null);
  }

  if (!utilisateur) return <Login apiUrl={apiUrl} onLogin={connexion} />;

  return (
    <>
      <Layout utilisateur={utilisateur} onLogout={deconnexion} />
      <div className="container">
        <Routes>
          <Route path="/patients" element={<Patient apiUrl={apiUrl} />} />
          <Route path="/consultations" element={<Consultation apiUrl={apiUrl} />} />
          <Route path="/prescriptions" element={<Prescription apiUrl={apiUrl} />} />
          {utilisateur.role === "Administrateur" && (
            <Route path="/utilisateurs" element={<Utilisateur apiUrl={apiUrl} />} />
          )}
          <Route path="*" element={<Navigate to="/patients" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
