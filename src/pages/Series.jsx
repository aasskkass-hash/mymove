import { useState, useEffect } from 'react';
import { getSeries } from '../services/api';
import MovieGrid from '../components/MovieGrid';
import './CategoryPage.css';

const seriesCategories = [
  { id: 'agnbi', label: 'مسلسلات أجنبية' },
  { id: 'arabic', label: 'مسلسلات عربية' },
  { id: 'turkish', label: 'مسلسلات تركية' },
  { id: 'asian', label: 'مسلسلات آسيوية' },
  { id: 'cartoon', label: 'مسلسلات كرتون' },
  { id: 'anime', label: 'مسلسلات أنمي' },
  { id: 'anime_dubbed', label: 'أنمي مدبلج' },
  { id: 'latin', label: 'مسلسلات لاتينية' },
  { id: 'documentary', label: 'مسلسلات وثائقية' },
];

const Series = () => {
  const [activeCategory, setActiveCategory] = useState('agnbi');
  const [series, setSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setPage(1);
    fetchSeries(activeCategory, 1);
  }, [activeCategory]);

  const fetchSeries = async (category, pageNum) => {
    try {
      setLoading(true);
      console.log('=== FETCHING SERIES ===');
      console.log('Category:', category);
      console.log('Page:', pageNum);
      
      const data = await getSeries(category, pageNum);
      console.log('Series API response:', data);
      
      // API returns array directly
      let newSeries = Array.isArray(data) ? data : [];
      console.log('New series count before filter:', newSeries.length);
      
      // 🎯 فلترة لكل التصنيفات - تأكد من أن المسلسل ينتمي للتصنيف الصحيح
      const categoryFilters = {
        'agnbi': (series) => {
          const cat = (series.category || '').toLowerCase();
          return cat.includes('اجنبي') && !cat.includes('هندي') && !cat.includes('تركي') && !cat.includes('عربي');
        },
        'arabic': (series) => {
          const cat = (series.category || '');
          return cat.includes('عربي') && !cat.includes('اجنبي');
        },
        'turkish': (series) => {
          const cat = (series.category || '');
          return cat.includes('تركي');
        },
        'asian': (series) => {
          const cat = (series.category || '');
          return cat.includes('آسيوي') || cat.includes('كوري') || cat.includes('ياباني');
        },
        'cartoon': (series) => {
          const cat = (series.category || '').toLowerCase();
          return cat.includes('كرتون') || cat.includes('animation');
        },
        'anime': (series) => {
          const cat = (series.category || '');
          return cat.includes('أنمي') || cat.includes('انمي');
        },
        'anime_dubbed': (series) => {
          const cat = (series.category || '');
          return cat.includes('أنمي') && cat.includes('مدبلج');
        },
        'latin': (series) => {
          const cat = (series.category || '');
          return cat.includes('لاتيني') || cat.includes('اسباني');
        },
        'documentary': (series) => {
          const cat = (series.category || '');
          return cat.includes('وثائقي');
        },
      };

      if (categoryFilters[category]) {
        const beforeFilter = newSeries.length;
        newSeries = newSeries.filter(categoryFilters[category]);
        console.log(`${category} filter applied: ${beforeFilter} → ${newSeries.length} items`);
        
        if (newSeries.length === 0) {
          console.warn(`⚠️ No series match the ${category} category after filtering!`);
        }
      }
      
      console.log('Final series count:', newSeries.length);
      
      if (pageNum === 1) {
        setSeries(newSeries);
      } else {
        setSeries(prev => [...prev, ...newSeries]);
      }
      
      setHasMore(newSeries.length >= 20);
      
      if (newSeries.length === 0) {
        console.warn('⚠️ No series found for category:', category);
      }
    } catch (error) {
      console.error('=== SERIES ERROR ===');
      console.error('Category:', category);
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchSeries(activeCategory, nextPage);
  };

  const activeLabel = seriesCategories.find(c => c.id === activeCategory)?.label || 'مسلسلات';

  return (
    <div className="category-page">
      <div className="container">
        <h1 className="page-title">المسلسلات</h1>
        
        {/* Category Tabs */}
        <div className="category-tabs">
          {seriesCategories.map((category) => (
            <button
              key={category.id}
              className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Series Grid */}
        <MovieGrid 
          movies={series} 
          loading={loading} 
          title={activeLabel}
          type="series"
        />

        {/* Load More */}
        {!loading && hasMore && series.length > 0 && (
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

export default Series;
