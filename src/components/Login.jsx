import { useState } from "react";
import { api } from "../api";
//import logo from "../images/logo.jpg";

function Login({ apiUrl, onLogin }) {
  const [nomUtilisateur, setNom] = useState("");
  const [motPasse, setMotPasse] = useState("");
  const [erreur, setErreur] = useState("");

  async function connecter(e) {
    e.preventDefault();
    try {
      const data = await api(`${apiUrl}/utilisateurs/login`, "POST", { nomUtilisateur, motPasse });
      onLogin(data.utilisateur);
    } catch (err) {
      setErreur(err.message);
    }
  }

  return (
    <div className="container login">
      {/* <img src={logo} alt="Logo de l'hôpital" className="logo" /> */}
      <img src="/images/logo.jpg" alt="Logo de l'hôpital" className="logo" />
      <h1>Connexion</h1>
      <hr />
      {erreur && <p className="erreur">{erreur}</p>}
      <form className="formulaire" onSubmit={connecter}>
        <label>
          Nom d'utilisateur
          <input value={nomUtilisateur} onChange={(e) => setNom(e.target.value)} required />
        </label>
        <label>
          Mot de passe
          <input type="password" value={motPasse} onChange={(e) => setMotPasse(e.target.value)} required />
        </label>
        <div>
          <button type="submit">Se connecter</button>
        </div>
      </form>
    </div>
  );
}

export default Login;
