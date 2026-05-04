import axios from 'axios';
import { axiosClient } from './axiosClient';
import type { Movie, ApiResponse } from '../types/api';

const MOVIE_SERVICE_URL = import.meta.env.VITE_MOVIE_SERVICE_URL || import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

const safeExtract = <T>(resp: any): T | null => {
  if (!resp) return null;
  if (resp.data !== undefined) {
    const d = resp.data;
    if (d && d.data !== undefined) return d.data as T;
    return d as T;
  }
  return resp as T;
};

export const movieApi = {
  getAllMovies: async (): Promise<Movie[]> => {
    try {
      const response = await axios.get<Movie[]>(`${MOVIE_SERVICE_URL}/movies`);
      return response.data || [];
    } catch (err) {
      console.warn('[movieApi] external movie service failed, falling back to internal', err);
      try {
        const resp = await axiosClient.get<ApiResponse<Movie[]>>('/movies');
        const extracted = safeExtract<Movie[]>(resp);
        return extracted || [];
      } catch (err2) {
        console.error('[movieApi] fallback internal movie API failed', err2);
        return [];
      }
    }
  },

  getMovieById: async (id: number): Promise<Movie> => {
    try {
      const response = await axios.get<Movie>(`${MOVIE_SERVICE_URL}/movies/${id}`);
      return response.data as Movie;
    } catch (err) {
      console.warn('[movieApi] external movie detail failed, falling back to internal', err);
      const resp = await axiosClient.get<ApiResponse<Movie>>(`/movies/${id}`);
      const extracted = safeExtract<Movie>(resp);
      if (extracted) return extracted;
      throw new Error('Failed to fetch movie');
    }
  },

  createMovie: async (movie: Omit<Movie, 'id'>): Promise<Movie> => {
    const response = await axiosClient.post<any, ApiResponse<Movie>>('/movies', movie);
    return response.data;
  },

  updateMovie: async (id: number, movie: Partial<Movie>): Promise<Movie> => {
    const response = await axiosClient.put<any, ApiResponse<Movie>>(`/movies/${id}`, movie);
    return response.data;
  },

  deleteMovie: async (id: number): Promise<void> => {
    await axiosClient.delete(`/movies/${id}`);
  },
};
