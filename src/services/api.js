import axios from 'axios';

const BASE_API = '/api-proxy';

const api = axios.create({
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// ✅ تنظيف الرد
const extractJsonFromResponse = (data) => {
  try {
    if (Array.isArray(data)) return data;
    if (data && typeof data === 'object') return data;

    if (typeof data === 'string') {
      let cleanData = data
        .replace(/<br\s*\/?>/gi, '')
        .replace(/<b[^>]*>.*?<\/b>/gi, '')
        .replace(/<i>.*?<\/i>/gi, '');

      let start = cleanData.indexOf('{');
      let end = cleanData.lastIndexOf('}');
      if (start !== -1 && end !== -1) {
        try {
          return JSON.parse(cleanData.substring(start, end + 1));
        } catch {}
      }

      start = cleanData.indexOf('[');
      end = cleanData.lastIndexOf(']');
      if (start !== -1 && end !== -1) {
        return JSON.parse(cleanData.substring(start, end + 1));
      }
    }

    return data;
  } catch {
    return data;
  }
};

// ✅ فلترة ذكية حسب النوع
const matchCategory = (item, type) => {
  const text = `${item.category || ''} ${item.title || ''}`.toLowerCase();

  switch (type) {
    case 'foreign':
      return text.includes('اجنبي');

    case 'arabic':
      return text.includes('عربي');

    case 'indian':
      return text.includes('هندي');

    case 'turkish':
      return text.includes('تركي');

    case 'asian':
      return text.includes('اسيوي');

    case 'anime_movies':
      return text.includes('انمي');

    case 'cartoon':
      return text.includes('كرتون');

    case 'dubbed':
      return text.includes('مدبلج');

    case 'doc':
      return text.includes('وثائقي');

    default:
      return false;
  }
};

// ✅ إزالة التكرار
const removeDuplicates = (movies) => {
  const seen = new Set();
  return movies.filter(movie => {
    const id = movie.link || movie.title;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
};

// 🎬 دالة موحدة
const fetchMoviesFromAPI = async (url, type) => {
  try {
    const response = await api.get(url);
    const data = extractJsonFromResponse(response.data);

    const results = Array.isArray(data) ? data : (data.results || []);

    // ✅ فلترة حقيقية
    const filtered = results.filter(item => matchCategory(item, type));

    // 🎯 ترتيب حسب السنة (الأحدث أولاً)
    const sorted = filtered.sort((a, b) => {
      // استخراج السنة من العنوان أو الرابط
      const yearMatchA = a.title?.match(/\b(20\d{2}|19\d{2})\b/);
      const yearMatchB = b.title?.match(/\b(20\d{2}|19\d{2})\b/);
      
      const yearA = yearMatchA ? parseInt(yearMatchA[0]) : 0;
      const yearB = yearMatchB ? parseInt(yearMatchB[0]) : 0;
      
      // إذا كانت السنوات متساوية، استخدم الترتيب الأصلي
      if (yearA === yearB) return 0;
      
      return yearB - yearA; // الأحدث أولاً
    });

    console.log(`${type} movies: ${sorted.length} items`);
    if (sorted.length > 0) {
      console.log(`Top 5 movies:`);
      sorted.slice(0, 5).forEach((m, i) => {
        const year = m.title?.match(/\b(20\d{2}|19\d{2})\b/)?.[0] || 'N/A';
        console.log(`  ${i + 1}. [${year}] ${m.title}`);
      });
    }

    // ✅ إزالة التكرار
    return removeDuplicates(sorted);

  } catch (error) {
    console.error(`Error fetching ${type}:`, error.message);
    return [];
  }
};


// 🎬 APIs
export const getForeignMovies = (page = 1) =>
  fetchMoviesFromAPI(`${BASE_API}/series.php?type=agnbi&page=${page}`, 'foreign');

export const getArabicMovies = (page = 1) =>
  fetchMoviesFromAPI(`${BASE_API}/movie.php?type=arabic&page=${page}`, 'arabic');

export const getIndianMovies = (page = 1) =>
  fetchMoviesFromAPI(`${BASE_API}/movie.php?type=indian&page=${page}`, 'indian');

export const getTurkishMovies = (page = 1) =>
  fetchMoviesFromAPI(`${BASE_API}/movie.php?type=turkish&page=${page}`, 'turkish');

export const getAsianMovies = (page = 1) =>
  fetchMoviesFromAPI(`${BASE_API}/movie.php?type=asian&page=${page}`, 'asian');

export const getCartoonMovies = (page = 1) =>
  fetchMoviesFromAPI(`${BASE_API}/movie.php?type=cartoon&page=${page}`, 'cartoon');

export const getAnimeMovies = (page = 1) =>
  fetchMoviesFromAPI(`${BASE_API}/movie.php?type=anime_movies&page=${page}`, 'anime_movies');

export const getDubbedMovies = (page = 1) =>
  fetchMoviesFromAPI(`${BASE_API}/movie.php?type=dubbed&page=${page}`, 'dubbed');

export const getDocumentaryMovies = (page = 1) =>
  fetchMoviesFromAPI(`${BASE_API}/movie.php?type=doc&page=${page}`, 'doc');


// 🔍 البحث
export const searchContent = async (query, page = 1) => {
  try {
    const url = `${BASE_API}/?q=${encodeURIComponent(query)}&page=${page}`;
    const response = await api.get(url);
    const data = extractJsonFromResponse(response.data);

    return removeDuplicates(Array.isArray(data) ? data : (data.results || []));
  } catch {
    return [];
  }
};


// 📺 المسلسلات
export const getSeries = async (type = 'agnbi', page = 1) => {
  try {
    // جميع أنواع المسلسلات تحتاج type parameter
    const url = `${BASE_API}/series.php?type=${type}&page=${page}`;
    console.log('=== FETCHING SERIES ===');
    console.log('URL:', url);
    console.log('Type:', type);
    
    const response = await api.get(url);
    const data = extractJsonFromResponse(response.data);
    const results = Array.isArray(data) ? data : (data.results || []);
    
    console.log(`Series results (${type}):`, results.length);
    if (results.length > 0) {
      console.log('First series category:', results[0].category);
    }
    
    return removeDuplicates(results);
  } catch (error) {
    console.error('Get series error:', error);
    return [];
  }
};


// 🎬 التفاصيل
export const getContentDetails = async (link) => {
  try {
    const url = `${BASE_API}/link.php?link=${encodeURIComponent(link)}`;
    const response = await api.get(url);
    return extractJsonFromResponse(response.data);
  } catch {
    return null;
  }
};


// ⭐ الصفحة الرئيسية
export const getFeaturedContent = async () => {
  try {
    const [foreignMovies, arabicMovies, series] = await Promise.all([
      getForeignMovies(1),
      getArabicMovies(1),
      getSeries('arabic', 1)
    ]);

    return {
      foreignMovies,
      arabicMovies,
      series
    };
  } catch {
    return {
      foreignMovies: [],
      arabicMovies: [],
      series: []
    };
  }
};

export default api;