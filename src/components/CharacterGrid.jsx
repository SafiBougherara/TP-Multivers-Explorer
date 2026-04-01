import CharacterCard from './CharacterCard';
import { useNavigate } from 'react-router-dom';

// Grille de personnages
export default function CharacterGrid({ characters }) {
  const navigate = useNavigate();
  return (
    <div className="grid">
      {characters.map((c) => (
        <CharacterCard
          key={c.id}
          character={c}
          onClick={() => navigate(`/character/${c.id}`)}
        />
      ))}
    </div>
  );
}
