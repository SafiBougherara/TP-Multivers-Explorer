import { useState, useEffect } from 'react';
import { fetchCharacters } from '../services/api';
import CharacterGrid from '../components/CharacterGrid';
import Pagination from '../components/Pagination';

export default function HomePage() {
  const [url, setUrl] = useState('https://rickandmortyapi.com/api/character');
  const [data, setData] = useState(null);   // { info, results }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Re-fetch à chaque changement d'URL
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchCharacters(url)
      .then((json) => { if (!cancelled) setData(json); })
      .catch((err) => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [url]);

  return (
    <main className="home">
      <h1>Personnages de Rick &amp; Morty</h1>

      {loading && <p className="loader">Chargement…</p>}
      {error && <p className="error-msg">Une erreur est survenue : {error}</p>}

      {!loading && !error && data && (
        <>
          <CharacterGrid characters={data.results} />
          <Pagination
            info={data.info}
            loading={loading}
            onPrev={() => setUrl(data.info.prev)}
            onNext={() => setUrl(data.info.next)}
          />
        </>
      )}
    </main>
  );
}
