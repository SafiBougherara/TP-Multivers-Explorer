const BASE_URL = 'https://rickandmortyapi.com/api';

// Récupère une page de personnages (par URL complète ou page numéro)
export async function fetchCharacters(url = `${BASE_URL}/character`) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Erreur ${res.status}`);
  return res.json(); // { info, results }
}

// Récupère un personnage par son ID
export async function fetchCharacterById(id) {
  const res = await fetch(`${BASE_URL}/character/${id}`);
  if (!res.ok) throw new Error(`Erreur ${res.status}`);
  return res.json();
}
