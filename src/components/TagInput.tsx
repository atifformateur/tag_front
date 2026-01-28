import { useState } from 'react';

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  disabled?: boolean;
}

/**
 * Composant pour gérer les tags (comme Instagram/TikTok)
 * Permet d'ajouter des tags en tapant et en appuyant sur Entrée
 */
function TagInput({ tags, onChange, disabled = false }: TagInputProps) {
  // État pour l'input de tag
  const [inputValue, setInputValue] = useState('');

  /**
   * Ajoute un tag quand on appuie sur Entrée ou sur la virgule
   */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Si on appuie sur Entrée ou sur la virgule
    if ((e.key === 'Enter' || e.key === ',') && inputValue.trim()) {
      e.preventDefault(); // Empêche le comportement par défaut

      const newTag = inputValue.trim().toLowerCase();

      // Vérifier que le tag n'existe pas déjà
      if (newTag && !tags.includes(newTag)) {
        onChange([...tags, newTag]);
        setInputValue(''); // Réinitialiser l'input
      } else {
        setInputValue(''); // Réinitialiser même si doublon
      }
    }

    // Si on appuie sur Backspace et que l'input est vide, supprimer le dernier tag
    if (e.key === 'Backspace' && inputValue === '' && tags.length > 0) {
      onChange(tags.slice(0, -1));
    }
  };

  /**
   * Supprime un tag quand on clique sur le X
   */
  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div>
      {/* Container pour les tags affichés */}
      <div className={`tag-input-container ${disabled ? 'disabled' : ''}`}>
        {/* Afficher les tags existants */}
        {tags.map((tag) => (
          <span key={tag} className="tag-badge">
            {tag}
            {!disabled && (
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="tag-remove-button"
                aria-label={`Supprimer le tag ${tag}`}
              >
                ×
              </button>
            )}
          </span>
        ))}

        {/* Input pour ajouter un nouveau tag */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length === 0 ? 'Tapez un tag et appuyez sur Entrée' : ''}
          disabled={disabled}
          className="tag-input-field"
        />
      </div>

      {/* Indication pour l'utilisateur */}
      <p className="tag-input-hint">
        Appuyez sur Entrée ou tapez une virgule pour ajouter un tag
      </p>
    </div>
  );
}

export default TagInput;
