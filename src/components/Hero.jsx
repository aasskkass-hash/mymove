import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Info, Star, Calendar, Clock } from 'lucide-react';
import './Hero.css';

const Hero = ({ movie }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
  }, [movie]);

  if (!movie) return null;

  const title = movie.title || movie.name || 'Unknown';
  const backdrop = movie.backdrop || movie.background || movie.image;
  const description = movie.description || movie.overview || movie.plot || '';
  const rating = movie.rating || movie.vote_average || movie.rate || 0;
  const year = movie.year || movie.release_date?.substring(0, 4) || '';
  const duration = movie.duration || movie.runtime || '';
  const link = movie.link || '#';

  return (
    <div className="hero">
      {/* Background Image */}
      <div className="hero-background">
        {backdrop && (
          <img
            src={backdrop}
            alt={title}
            onLoad={() => setIsLoaded(true)}
            className={isLoaded ? 'loaded' : ''}
          />
        )}
        <div className="hero-gradient"></div>
      </div>

      {/* Content */}
      <div className="hero-content">
        <div className="container">
          <div className="hero-info">
            <h1 className="hero-title">{title}</h1>
            
            <div className="hero-meta">
              {rating > 0 && (
                <span className="hero-rating">
                  <Star size={16} fill="#f5c518" />
                  {rating.toFixed(1)}
                </span>
              )}
              {year && (
                <span className="hero-year">
                  <Calendar size={14} />
                  {year}
                </span>
              )}
              {duration && (
                <span className="hero-duration">
                  <Clock size={14} />
                  {duration}
                </span>
              )}
            </div>

            <p className="hero-description">
              {description.length > 200 
                ? description.substring(0, 200) + '...' 
                : description}
            </p>

            <div className="hero-actions">
              <Link 
                to={`/watch/${encodeURIComponent(link)}`} 
                className="btn btn-primary hero-btn"
                state={{ movie }}
              >
                <Play size={20} fill="white" />
                مشاهدة الآن
              </Link>
              <Link 
                to={`/watch/${encodeURIComponent(link)}`} 
                className="btn btn-secondary hero-btn"
                state={{ movie }}
              >
                <Info size={20} />
                المزيد من المعلومات
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
