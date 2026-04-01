import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchCharacterById } from '../services/api';
import EvaluationForm from '../components/EvaluationForm';

export default function CharacterDetail() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Re-fetch si l'ID change dans l'URL
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setCharacter(null);

    fetchCharacterById(id)
      .then((data) => { if (!cancelled) setCharacter(data); })
      .catch((err) => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [id]);

  return (
    <main className="detail">
      {loading && <p className="loader">Chargement…</p>}
      {error && <p className="error-msg">Une erreur est survenue : {error}</p>}

      {character && (
        <>
          <div className="detail-card">
            <img src={character.image} alt={character.name} />
            <div className="detail-info">
              <h1>{character.name}</h1>
              <p><strong>Statut :</strong> {character.status}</p>
              <p><strong>Espèce :</strong> {character.species}</p>
              <p><strong>Origine :</strong> {character.origin.name}</p>
            </div>
          </div>

          <EvaluationForm characterName={character.name} />
        </>
      )}
    </main>
  );
}
