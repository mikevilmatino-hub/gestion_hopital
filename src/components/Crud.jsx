import { useCallback, useEffect, useState } from "react";
import { api, dateCourte } from "../api";
import { useLocation } from "react-router";

// Composant réutilisable : liste, filtre, pagination, ajout, modification, suppression.
// On n'aura pas besoin de recopier tous ces codes dans les autres composants comme patients,
// consultation, prescription, etc...
// Chaque page (Patient, Consultation...) lui donne seulement sa configuration.
function Crud({
  titre,
  image,
  url, // adresse de la ressource, ex. .../api/patients
  colonnes, // [{ nom, label, afficher? }]
  champs, // [{ nom, label, type, options, requis, defaut }]
  actionsLigne, // boutons en plus sur chaque ligne
  cle, // (ligne) => identifiant unique
  filtre, // { nom, label, type, options }
  urlElement = (ligne) => `${url}/${cle(ligne)}`, // adresse pour PUT et DELETE
  corpsModif = (form) => form,
  corpsSuppr = () => undefined,
}) {
  const [lignes, setLignes] = useState([]);
  const [limit, setLimit] = useState(5);
  const [page, setPage] = useState(1);
  const [valeurFiltre, setValeurFiltre] = useState("");
  // const [form, setForm] = useState(null); // null = formulaire fermé
  const nouveau = useLocation().state?.nouveau; // vient d'une autre page
  const [form, setForm] = useState(() =>
    nouveau
      ? { ...Object.fromEntries(champs.map((c) => [c.nom, c.defaut?.() ?? ""])), ...nouveau }
      : null);

  const [enModif, setEnModif] = useState(null); // ligne en cours de modification
  const [erreur, setErreur] = useState("");

  const charger = useCallback(async () => {
    const query = valeurFiltre
      ? `?${filtre.nom}=${encodeURIComponent(valeurFiltre)}`
      : "";
    try {
      setLignes(await api(url + query));
      setErreur("");
    } catch (e) {
      setErreur(e.message);
    }
  }, [url, valeurFiltre, filtre.nom]);

  useEffect(() => {
    charger();
  }, [charger]);

  const nbPages = Math.max(1, Math.ceil(lignes.length / limit));
  const pageActuelle = Math.min(page, nbPages); // évite une page vide après suppression
  const debut = (pageActuelle - 1) * limit;

  function ouvrir(ligne) {
    const valeurs = {};
    champs.forEach((c) => {
      let v = ligne ? ligne[c.nom] : (c.defaut?.() ?? "");
      if (c.type === "date") v = dateCourte(v);
      valeurs[c.nom] = v ?? "";
    });
    setEnModif(ligne);
    setForm(valeurs);
    setErreur("");
  }

  async function enregistrer(e) {
    e.preventDefault(); // empêche le rechargement de la page
    const corps = { ...form };
    champs.forEach((c) => {
      if (c.videNull) corps[c.nom] = corps[c.nom].trim() || null;
      // L'API attend des nombres pour les identifiants et les mesures
      if (c.nombre && corps[c.nom] !== "") corps[c.nom] = Number(corps[c.nom]);
    });
    try {
      if (enModif) {
        await api(urlElement(enModif), "PUT", corpsModif(corps, enModif));
      } else {
        await api(url, "POST", corps);
      }
      setForm(null);
      await charger();
    } catch (err) {
      setErreur(err.message.includes("Duplicate entry")
      ? "Cet email ou ce téléphone est déjà utilisé."
      : err.message);
    }
  }

  async function supprimer(ligne) {
    if (!window.confirm("Confirmer la suppression ?")) return;
    try {
      await api(urlElement(ligne), "DELETE", corpsSuppr(ligne));
      await charger();
    } catch (err) {
      // Clé étrangère : on remplace le message SQL par une phrase claire
      setErreur(
        err.message.includes("foreign key")
          ? "Suppression impossible : d'autres données dépendent de cet enregistrement."
          : err.message
      );
    }
  }

  // Dessine le bon champ selon son type
  function saisie(c, valeur, changer) {
    if (c.options) {
      return (
        <select value={valeur} required={c.requis || (c.requisAjout && !enModif)} onChange={(e) => changer(e.target.value)}>
          <option value="">{c.vide ?? "-- Choisir --"}</option>
          {c.options.map((o) => (
            <option key={o.valeur ?? o} value={o.valeur ?? o}>
              {o.texte ?? o}
            </option>
          ))}
        </select>
      );
    }
    return (
      <input
        type={c.type || "text"}
        step={c.type === "number" ? "any" : undefined}
        value={valeur}
        required={c.requis || (c.requisAjout && !enModif)}
        onChange={(e) => changer(e.target.value)}
      />
    );
  }

  return (
    <div className={image}>
      <div className="titre">
        <h1>{titre}</h1>
        <button onClick={() => ouvrir(null)} title="Ajouter">➕</button>
      </div>
      <hr />
      {erreur && <p className="erreur">{erreur}</p>}

      {form && (
        <form className="formulaire" onSubmit={enregistrer}>
          {champs.map((c) => (
            <label key={c.nom}>
              {c.label}
              {saisie(c, form[c.nom], (v) => setForm({ ...form, [c.nom]: v }))}
            </label>
          ))}
          <div>
            <button type="submit">{enModif ? "Modifier" : "Enregistrer"}</button>
            <button type="button" onClick={() => setForm(null)}>Annuler</button>
          </div>
        </form>
      )}

      <div className="barre">
        <label>
          Affiche :
          <select onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
          </select>
        </label>
        <label>
          {filtre.label} :
          {saisie({ ...filtre, vide: "Tous" }, valeurFiltre, (v) => { setValeurFiltre(v); setPage(1); })}
        </label>
      </div>

      <div className="tableau">
        <table>
          <thead>
            <tr>
              <th>#</th>
              {colonnes.map((c) => <th key={c.nom}>{c.label}</th>)}
              <th></th>
            </tr>
          </thead>
          <tbody>
            {lignes.slice(debut, debut + limit).map((ligne, index) => (
              <tr key={cle(ligne)}>
                <td>{debut + index + 1}</td>
                {colonnes.map((c) => (
                  <td key={c.nom}>{c.afficher ? c.afficher(ligne) : ligne[c.nom]}</td>
                ))}
                <td className="actions"> 
                  {actionsLigne?.(ligne)}
                  <button className="btn-edit" onClick={() => ouvrir(ligne)}>✏️</button>
                  <button className="btn-delete" onClick={() => supprimer(ligne)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {lignes.length === 0 && <p>Aucun enregistrement.</p>}
      </div>

      <div className="pagination">
        <button onClick={() => setPage(pageActuelle - 1)} disabled={pageActuelle === 1}>
          Précédent
        </button>
        <span>Page {pageActuelle} sur {nbPages}</span>
        <button onClick={() => setPage(pageActuelle + 1)} disabled={pageActuelle === nbPages}>
          Suivant
        </button>
      </div>
    </div>
  );
}

export default Crud;
