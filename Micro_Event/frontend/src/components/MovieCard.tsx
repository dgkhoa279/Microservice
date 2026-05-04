import { useNavigate } from 'react-router-dom';
import type { Movie } from '../types/api';

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard = ({ movie }: MovieCardProps) => {
  const navigate = useNavigate();

  const handleSelectMovie = () => {
    navigate(`/product/${movie.id}`);
  };

  return (
    <div
      style={{
        border: '1px solid var(--color-gray-300)',
        borderRadius: '8px',
        overflow: 'hidden',
        backgroundColor: '#fff',
        transition: 'transform 0.3s, box-shadow 0.3s',
        cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
      }}
    >
      {/* Poster Image */}
      <div
        style={{
          width: '100%',
          height: '300px',
          overflow: 'hidden',
          backgroundColor: 'var(--color-gray-200)',
          position: 'relative',
        }}
      >
        <img
          src={movie.imageUrl}
          alt={movie.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.3s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)';
          }}
        />
        {/* Duration Badge */}
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            color: '#fff',
            padding: '6px 12px',
            borderRadius: '4px',
            fontSize: '0.85rem',
            fontWeight: 'bold',
          }}
        >
          ⏱️ {movie.duration} phút
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '16px' }}>
        {/* Title */}
        <h3
          style={{
            margin: '0 0 8px 0',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            color: 'var(--color-black)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {movie.title}
        </h3>

        {/* Description */}
        <p
          style={{
            margin: '0 0 16px 0',
            fontSize: '0.9rem',
            color: 'var(--color-gray-600)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {movie.description}
        </p>

        {/* Button */}
        <button
          onClick={handleSelectMovie}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: 'var(--color-gold)',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--color-gold-dark)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--color-gold)';
          }}
        >
          🎫 Chọn Phim
        </button>
      </div>
    </div>
  );
};
