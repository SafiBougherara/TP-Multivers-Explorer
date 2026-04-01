// Boutons de pagination Précédent / Suivant
export default function Pagination({ info, onPrev, onNext, loading }) {
  return (
    <div className="pagination">
      <button onClick={onPrev} disabled={!info?.prev || loading}>
        ← Précédent
      </button>
      <button onClick={onNext} disabled={!info?.next || loading}>
        Suivant →
      </button>
    </div>
  );
}
