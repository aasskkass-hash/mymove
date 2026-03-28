import { useState, useEffect } from 'react';
import { 
  getForeignMovies, 
  getArabicMovies, 
  getIndianMovies, 
  getTurkishMovies, 
  getAsianMovies, 
  getCartoonMovies, 
  getAnimeMovies, 
  getDubbedMovies, 
  getDocumentaryMovies 
} from '../services/api';
import MovieGrid from '../components/MovieGrid';
import './CategoryPage.css';

// خريطة الدوال لكل تصنيف
const movieFunctions = {
  'agnbi': getForeignMovies,
  'arabic': getArabicMovies,
  'indian': getIndianMovies,
  'turkish': getTurkishMovies,
  'asian': getAsianMovies,
  'cartoon': getCartoonMovies,
  'anime_movies': getAnimeMovies,
  'dubbed': getDubbedMovies,
  'doc': getDocumentaryMovies,
};

const movieCategories = [
  { id: 'agnbi', label: 'أفلام أجنبية' },
  { id: 'arabic', label: 'أفلام عربية' },
  { id: 'indian', label: 'أفلام هندية' },
  { id: 'turkish', label: 'أفلام تركية' },
  { id: 'asian', label: 'أفلام آسيوية' },
  { id: 'cartoon', label: 'أفلام كرتون' },
  { id: 'anime_movies', label: 'أفلام أنمي' },
  { id: 'dubbed', label: 'أفلام مدبلجة' },
  { id: 'doc', label: 'أفلام وثائقية' },
];

const Movies = () => {
  const [activeCategory, setActiveCategory] = useState('agnbi');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setPage(1);
    fetchMovies(activeCategory, 1);
  }, [activeCategory]);

  const fetchMovies = async (category, pageNum) => {
    try {
      setLoading(true);
      
      // الحصول على الدالة المناسبة للتصنيف
      const getMovieFunc = movieFunctions[category];
      
      if (!getMovieFunc) {
        console.error('No function found for category:', category);
        setMovies([]);
        setLoading(false);
        return;
      }
      
      console.log('=== FETCHING MOVIES ===');
      console.log('Category:', category);
      console.log('Page:', pageNum);
      
      const data = await getMovieFunc(pageNum);
      console.log('API DATA:', data);
      console.log('Data Type:', typeof data);
      console.log('Is Array?', Array.isArray(data));

      // ✅ تنظيف البيانات
      let newMovies = [];

      if (Array.isArray(data)) {
        console.log('✓ Data is array, using directly');
        newMovies = data;
      } else if (typeof data === 'string') {
        console.log('✓ Data is string, parsing...');
        try {
          const start = data.indexOf('[');
          const end = data.lastIndexOf(']');
          const json = data.substring(start, end + 1);
          newMovies = JSON.parse(json);
          console.log('Parsed JSON:', newMovies);
        } catch (e) {
          console.error('Parse error:', e);
        }
      } else if (Array.isArray(data?.data)) {
        console.log('✓ Data.data is array, using it');
        newMovies = data.data;
      } else if (data && typeof data === 'object') {
        console.log('✓ Data is object, checking keys...');
        console.log('Object keys:', Object.keys(data));
        if (Array.isArray(data.results)) {
          console.log('✓ data.results is array');
          newMovies = data.results;
        } else {
          // Try to convert object to array
          newMovies = Object.values(data).filter(item => typeof item === 'object' && item !== null);
          console.log('Converted object to array:', newMovies);
        }
      }

      console.log('Extracted newMovies length:', newMovies.length);
      console.log('First 3 items:', newMovies.slice(0, 3));

      // 🎬 فلترة: أظهر فقط الأفلام (بدون حلقات/مسلسلات)
      if (newMovies.length === 0) {
        console.warn('⚠️ No movies found in API response!');
        setMovies([]);
        setLoading(false);
        return;
      }

      console.log('=== MOVIE DATA SAMPLE ===');
      console.log('Sample item keys:', Object.keys(newMovies[0] || {}));
      console.log('Sample episode value:', newMovies[0]?.episode);
      console.log('Sample title:', newMovies[0]?.title);
      
      // فلتر بسيط - استبعد اللي عنده رقم حلقة (لأنها مسلسلات)
      const beforeCount = newMovies.length;
      newMovies = newMovies.filter(movie => {
        const episode = movie?.episode;
        // استبعد إذا كان فيه episode وليس فارغ
        return !episode || episode === '' || episode === 'null' || episode === 'undefined' || episode === null;
      });
      
      console.log(`Filtered: ${beforeCount} → ${newMovies.length} items`);

      // 🎯 فلترة إضافية للأجنبي (بدون هندي)
      if (category === 'agnbi') {
        const beforeFilter = newMovies.length;
        newMovies = newMovies.filter(movie => {
          const cat = (movie.category || '').toLowerCase();
          return cat.includes('اجنبي') && !cat.includes('هندي');
        });
        console.log(`Foreign filter: ${beforeFilter} → ${newMovies.length} items`);
      }

      // 🎯 فلترة لكل التصنيفات - تأكد من أن الفيلم ينتمي للتصنيف الصحيح
      const categoryFilters = {
        'arabic': (movie) => {
          const cat = (movie.category || '');
          return cat.includes('عربي') && !cat.includes('اجنبي');
        },
        'indian': (movie) => {
          const cat = (movie.category || '');
          return cat.includes('هندي');
        },
        'turkish': (movie) => {
          const cat = (movie.category || '');
          return cat.includes('تركي');
        },
        'asian': (movie) => {
          const cat = (movie.category || '');
          return cat.includes('آسيوي') || cat.includes('كوري') || cat.includes('ياباني') || cat.includes('صيني');
        },
        'cartoon': (movie) => {
          const cat = (movie.category || '').toLowerCase();
          return cat.includes('كرتون') || cat.includes('animation') || cat.includes('انيميشن');
        },
        'anime_movies': (movie) => {
          const cat = (movie.category || '');
          return cat.includes('أنمي') || cat.includes('انمي');
        },
        'dubbed': (movie) => {
          const cat = (movie.category || '');
          return cat.includes('مدبلج');
        },
        'doc': (movie) => {
          const cat = (movie.category || '');
          return cat.includes('وثائقي');
        },
      };

      if (categoryFilters[category]) {
        const beforeFilter = newMovies.length;
        newMovies = newMovies.filter(categoryFilters[category]);
        console.log(`${category} filter applied: ${beforeFilter} → ${newMovies.length} items`);
        
        if (newMovies.length === 0) {
          console.warn(`⚠️ No movies match the ${category} category after filtering!`);
          console.log('Sample movie categories from API:');
          newMovies.slice(0, 5).forEach((m, i) => {
            console.log(`  ${i + 1}. "${m.title}" - Category: "${m.category}"`);
          });
        }
      }

      console.log('FINAL MOVIES:', newMovies);
      console.log('First movie details:', newMovies[0]);

      if (pageNum === 1) {
        setMovies(newMovies);
      } else {
        setMovies(prev => [...prev, ...newMovies]);
      }

      setHasMore(newMovies.length >= 10);

    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMovies(activeCategory, nextPage);
  };

  const activeLabel =
    movieCategories.find(c => c.id === activeCategory)?.label || 'أفلام';

  return (
    <div className="category-page">
      <div className="container">
        <h1 className="page-title">الأفلام</h1>

        {/* التصنيفات */}
        <div className="category-tabs">
          {movieCategories.map((category) => (
            <button
              key={category.id}
              className={`category-tab ${
                activeCategory === category.id ? 'active' : ''
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* عرض الأفلام */}
        <MovieGrid
          movies={movies}
          loading={loading}
          title={activeLabel}
          type="movie"
        />

        {/* تحميل المزيد */}
        {!loading && hasMore && movies.length > 0 && (
          <div className="load-more">
            <button onClick={loadMore} className="btn btn-secondary">
              تحميل المزيد
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Movies;