import { Link } from 'react-router-dom';
import { Star, Play, Calendar, Clock } from 'lucide-react';
import './MovieCard.css';

const MovieCard = ({ movie, type = 'movie' }) => {
  // Clean title - remove Arabic prefixes/suffixes
  const cleanTitle = (rawTitle) => {
    if (!rawTitle) return 'Unknown Title';
    return rawTitle
      .replace(/مشاهدة فيلم/g, '')
      .replace(/مشاهدة مسلسل/g, '')
      .replace(/مترجم/g, '')
      .replace(/مدبلج/g, '')
      .replace(/كامل/g, '')
      .trim();
  };

  // Extract data based on API response structure
  const title = cleanTitle(movie.title || movie.name);
  const image = movie.image || movie.poster || movie.thumbnail || 'https://via.placeholder.com/300x450?text=No+Image';
  const rating = movie.rating || movie.vote_average || movie.rate || 0;
  const year = movie.year || movie.release_date?.substring(0, 4) || 'N/A';
  const link = movie.link || movie.url || '#';
  const id = movie.id || link;

  return (
    <Link 
      to={`/watch/${encodeURIComponent(link)}`} 
      className="movie-card"
      state={{ movie, type }}
    >
      <div className="movie-card-image">
        <img 
          src={image} 
          alt={title}
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
          }}
        />
        <div className="movie-card-overlay">
          <div className="play-button">
            <Play size={40} fill="white" />
          </div>
        </div>
        {rating > 0 && (
          <div className="movie-rating">
            <Star size={12} fill="#f5c518" />
            <span>{rating.toFixed(1)}</span>
          </div>
        )}
      </div>
      
      <div className="movie-card-info">
        <h3 className="movie-title" title={title}>{title}</h3>
        <div className="movie-meta">
          <span className="movie-year">
            <Calendar size={12} />
            {year}
          </span>
          {movie.duration && (
            <span className="movie-duration">
              <Clock size={12} />
              {movie.duration}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
