import { Link, NavLink } from "react-router";
//import logo from "../images/logo.jpg";

function Layout({ utilisateur, onLogout }) {
  return (
    <div className="entete">
      <header>
        <Link to="/patients" className="nav-link">
          {/* <img src={logo} alt="" style={{ width: 32, verticalAlign: "middle", marginRight: 8 }} /> */}
          <img src="/images/logo.jpg" alt="" style={{ width: 32, verticalAlign: "middle", marginRight: 8 }} />
          Hôpital de Petite Place Cazeau
        </Link>
        
        <nav>
          <NavLink to="/patients" className="nav-link">Patients</NavLink>
          <NavLink to="/consultations" className="nav-link">Consultations</NavLink>
          <NavLink to="/prescriptions" className="nav-link">Prescriptions</NavLink>
          {utilisateur.role === "Administrateur" && (
            <NavLink to="/utilisateurs" className="nav-link">Utilisateurs</NavLink>
          )}
          <span>{utilisateur.nomUtilisateur} ({utilisateur.role}) </span>
          <button onClick={onLogout}>Déconnexion</button>
        </nav>
      </header>
    </div>
  );
}

export default Layout;
