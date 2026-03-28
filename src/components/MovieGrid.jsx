import MovieCard from './MovieCard';
import './MovieGrid.css';

const MovieGrid = ({ movies, loading, title, type = 'movie' }) => {
  if (loading) {
    return (
      <section className="movie-section">
        <div className="container">
          <h2 className="section-title skeleton-title"></h2>
          <div className="movie-grid">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="movie-card skeleton">
                <div className="movie-card-image"></div>
                <div className="movie-card-info">
                  <div className="movie-title"></div>
                  <div className="movie-meta"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <section className="movie-section">
        <div className="container">
          <h2 className="section-title">{title}</h2>
          <div className="no-results">
            <p>لا توجد نتائج</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="movie-section">
      <div className="container">
        {title && <h2 className="section-title">{title}</h2>}
        <div className="movie-grid">
          {movies.map((movie, index) => (
            <MovieCard 
              key={movie.id || movie.link || index} 
              movie={movie} 
              type={type}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieGrid;
