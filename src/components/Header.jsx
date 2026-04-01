import { Link } from 'react-router-dom';

// Barre de navigation globale
export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">🌌 Multivers Explorer</Link>
    </header>
  );
}
