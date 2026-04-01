// Carte d'un personnage (image, nom, espèce)
export default function CharacterCard({ character, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img src={character.image} alt={character.name} />
      <div className="card-info">
        <h3>{character.name}</h3>
        <p>{character.species}</p>
      </div>
    </div>
  );
}
