import FilmForm from './components/FilmForm';
import './styles.css';

/**
 * Composant principal de l'application
 * Simple et clair pour des juniors
 */
function App() {
  return (
    <main className="app-main">
      <header className="app-header">
        <h1 className="app-title">🎬 Gestion de Films avec Tags</h1>
        <p className="app-subtitle">
          Ajoutez des films et catégorisez-les avec des tags, comme sur Instagram ou TikTok
        </p>
      </header>

      <FilmForm />
    </main>
  );
}

export default App;
