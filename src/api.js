// Toutes les requêtes vers l'API passent par cette fonction.
export async function api(url, method = "GET", body) {
  const options = { method };
  if (body) {
    // Obligatoire pour qu'Express puisse lire req.body
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }
  const res = await fetch(url, options);
  const data = await res.json().catch(() => ({}));
  // fetch ne lève pas d'erreur sur un 401, 404 ou 500 : on le fait nous-mêmes
  if (!res.ok) throw new Error(data.error || `Erreur ${res.status}`);
  return data;
}

// Transforme une date reçue de l'API en AAAA-MM-JJ (heure locale)
export function dateCourte(valeur) {
  if (!valeur) return "";
  return valeur.includes("T")
    ? new Date(valeur).toLocaleDateString("en-CA")
    : valeur;
}

export const aujourdhui = () => new Date().toLocaleDateString("en-CA");
