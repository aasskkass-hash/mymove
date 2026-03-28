import { Link } from 'react-router-dom';
import { Film, Tv, Globe, Star, Heart, Sparkles } from 'lucide-react';
import './Categories.css';

const movieCategories = [
  { id: 'agnbi', label: 'أفلام أجنبية', icon: Globe, description: 'أحدث الأفلام الأجنبية المترجمة' },
  { id: 'arabic', label: 'أفلام عربية', icon: Film, description: 'أفلام عربية حصرية' },
  { id: 'indian', label: 'أفلام هندية', icon: Heart, description: 'أفلام بوليوود المميزة' },
  { id: 'turkish', label: 'أفلام تركية', icon: Star, description: 'أفلام تركية مترجمة' },
  { id: 'asian', label: 'أفلام آسيوية', icon: Sparkles, description: 'أفلام من كوريا واليابان والصين' },
  { id: 'cartoon', label: 'أفلام كرتون', icon: Film, description: 'أفلام Animation للأطفال والعائلة' },
  { id: 'anime_movies', label: 'أفلام أنمي', icon: Sparkles, description: 'أفلام أنمي ياباني' },
  { id: 'dubbed', label: 'أفلام مدبلجة', icon: Tv, description: 'أفلام أجنبية مدبلجة بالعربية' },
];

const seriesCategories = [
  { id: 'agnbi', label: 'مسلسلات أجنبية', icon: Globe, description: 'أحدث المسلسلات الأجنبية' },
  { id: 'arabic', label: 'مسلسلات عربية', icon: Tv, description: 'مسلسلات عربية حصرية' },
  { id: 'turkish', label: 'مسلسلات تركية', icon: Heart, description: 'مسلسلات تركية مترجمة' },
  { id: 'asian', label: 'مسلسلات آسيوية', icon: Star, description: 'دراما كورية وآسيوية' },
  { id: 'anime', label: 'مسلسلات أنمي', icon: Sparkles, description: 'أنمي ياباني مترجم' },
  { id: 'anime_dubbed', label: 'أنمي مدبلج', icon: Film, description: 'أنمي مدبلج بالعربية' },
];

const Categories = () => {
  return (
    <div className="categories-page">
      <div className="container">
        <h1 className="page-title">التصنيفات</h1>
        
        {/* Movies Section */}
        <section className="category-section">
          <h2 className="section-title">الأفلام</h2>
          <div className="categories-grid">
            {movieCategories.map((category) => (
              <Link
                key={category.id}
                to="/movies"
                className="category-card"
                onClick={() => localStorage.setItem('selectedMovieCategory', category.id)}
              >
                <div className="category-icon">
                  <category.icon size={32} />
                </div>
                <h3>{category.label}</h3>
                <p>{category.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Series Section */}
        <section className="category-section">
          <h2 className="section-title">المسلسلات</h2>
          <div className="categories-grid">
            {seriesCategories.map((category) => (
              <Link
                key={category.id}
                to="/series"
                className="category-card"
                onClick={() => localStorage.setItem('selectedSeriesCategory', category.id)}
              >
                <div className="category-icon">
                  <category.icon size={32} />
                </div>
                <h3>{category.label}</h3>
                <p>{category.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Categories;
