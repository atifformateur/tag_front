import { useState, FormEvent } from 'react';
import { createFilm } from '../services/api';
import TagInput from './TagInput';

/**
 * Composant de formulaire pour ajouter un film avec ses tags
 * Simple et clair pour des juniors
 */
function FilmForm() {
  // État pour le titre du film
  const [title, setTitle] = useState('');
  
  // État pour les tags (tableau de strings)
  const [tags, setTags] = useState<string[]>([]);
  
  // État pour gérer le chargement (pendant l'envoi)
  const [isLoading, setIsLoading] = useState(false);
  
  // État pour les messages d'erreur/succès
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  /**
   * Fonction appelée quand on soumet le formulaire
   */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // Validation simple : le titre est obligatoire
    if (!title.trim()) {
      setMessage({ type: 'error', text: 'Le titre est obligatoire' });
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      // Appel à l'API pour créer le film
      const newFilm = await createFilm({
        title: title.trim(),
        tags: tags,
      });

      // Succès : on réinitialise le formulaire
      setTitle('');
      setTags([]);
      setMessage({
        type: 'success',
        text: `Film "${newFilm.title}" créé avec succès !`,
      });
    } catch (error) {
      // Erreur : on affiche le message d'erreur
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Erreur inconnue',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="film-form">
      <h2>Ajouter un film</h2>

      {/* Champ titre */}
      <div className="form-group">
        <label htmlFor="title" className="form-label">
          Titre du film *
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex: Inception"
          disabled={isLoading}
          className="form-input"
        />
      </div>

      {/* Composant pour gérer les tags */}
      <div className="form-group">
        <label className="form-label">Tags</label>
        <TagInput tags={tags} onChange={setTags} disabled={isLoading} />
        <p className="form-hint">
          Ajoutez des tags pour catégoriser votre film (ex: action, sci-fi, thriller)
        </p>
      </div>

      {/* Message d'erreur ou de succès */}
      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Bouton de soumission */}
      <button type="submit" disabled={isLoading} className="submit-button">
        {isLoading ? 'Envoi en cours...' : 'Créer le film'}
      </button>
    </form>
  );
}

export default FilmForm;
