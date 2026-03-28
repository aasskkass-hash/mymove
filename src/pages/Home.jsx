import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import MovieGrid from '../components/MovieGrid';
import { getForeignMovies, getArabicMovies, getSeries } from '../services/api';
import './Home.css';

const Home = () => {
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [foreignMovies, setForeignMovies] = useState([]);
  const [arabicMovies, setArabicMovies] = useState([]);
  const [series, setSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentFeaturedIndex, setCurrentFeaturedIndex] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch all data in parallel using new functions
        const [foreignRes, arabicRes, seriesRes] = await Promise.all([
          getForeignMovies(1),
          getArabicMovies(1),
          getSeries('agnbi', 1)
        ]);

        // API returns array directly
        const foreign = Array.isArray(foreignRes) ? foreignRes : [];
        const arabic = Array.isArray(arabicRes) ? arabicRes : [];
        const seriesList = Array.isArray(seriesRes) ? seriesRes : [];

        console.log('=== HOME DATA ===');
        console.log('Foreign Movies:', foreign.length);
        if (foreign.length > 0) {
          console.log('First foreign movie:', foreign[0].title);
          console.log('Last foreign movie:', foreign[foreign.length - 1].title);
        }
        
        setForeignMovies(foreign.slice(0, 12));
        setArabicMovies(arabic.slice(0, 12));
        setSeries(seriesList.slice(0, 12));
        
        // Set featured movie (use multiple recent movies for rotation)
        if (foreign.length > 0) {
          // 🎯 خذ أول 10 أفلام حديثة للعرض الدوري
          const recentMovies = foreign.slice(0, Math.min(10, foreign.length));
          setFeaturedMovie(recentMovies[0]);
          
          console.log('=== FEATURED MOVIES ROTATION ===');
          console.log('Total movies for rotation:', recentMovies.length);
          recentMovies.forEach((m, i) => {
            console.log(`${i + 1}. ${m.title}`);
          });
          
          // 🎯 تغيير الفيلم كل 10 ثواني
          let index = 0;
          const rotateInterval = setInterval(() => {
            index = (index + 1) % recentMovies.length;
            setFeaturedMovie(recentMovies[index]);
            console.log(`[${new Date().toLocaleTimeString()}] Rotating to: ${recentMovies[index].title}`);
          }, 10000); // 10 seconds
          
          // Cleanup interval on unmount
          return () => clearInterval(rotateInterval);
        }
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <Hero movie={featuredMovie} />

      {/* Movie Sections */}
      <div className="content-sections">
        <MovieGrid 
          movies={foreignMovies} 
          loading={loading} 
          title="أفلام أجنبية"
          type="movie"
        />
        
        <MovieGrid 
          movies={arabicMovies} 
          loading={loading} 
          title="أفلام عربية"
          type="movie"
        />
        
        <MovieGrid 
          movies={series} 
          loading={loading} 
          title="مسلسلات أجنبية"
          type="series"
        />
      </div>
    </div>
  );
};

export default Home;
