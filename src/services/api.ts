/**
 * Service API pour communiquer avec le backend
 * Toutes les requêtes vers l'API passent par ici
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

/**
 * Types pour les données
 */
export interface Film {
  id: number;
  title: string;
  tags: string[];
}

export interface CreateFilmData {
  title: string;
  tags: string[];
}

/**
 * Crée un film avec ses tags
 * @param data - Les données du film (titre + tags)
 * @returns Le film créé
 */
export async function createFilm(data: CreateFilmData): Promise<Film> {
  const response = await fetch(`${API_URL}/api/films`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Erreur lors de la création du film');
  }

  const result = await response.json();
  return result.data;
}
