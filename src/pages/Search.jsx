import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, Loader2 } from 'lucide-react';
import { searchContent } from '../services/api';
import MovieGrid from '../components/MovieGrid';
import './Search.css';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState(query);

  useEffect(() => {
    if (query) {
      setPage(1);
      fetchResults(query, 1);
    }
  }, [query]);

  const fetchResults = async (searchTerm, pageNum) => {
    try {
      setLoading(true);
      const data = await searchContent(searchTerm, pageNum);

      console.log("SEARCH DATA:", data);

      // Handle different response formats
      let newResults = [];
      if (Array.isArray(data)) {
        newResults = data;
      } else if (data?.results) {
        newResults = data.results;
      } else if (data?.movies) {
        newResults = data.movies;
      }

      console.log("SEARCH RESULTS:", newResults);

      if (pageNum === 1) {
        setResults(newResults);
      } else {
        setResults(prev => [...prev, ...newResults]);
      }

      setHasMore(newResults.length >= 10);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchParams({ q: searchQuery.trim() });
    }
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchResults(query, nextPage);
  };

  return (
    <div className="search-page">
      <div className="container">
        {/* Search Header */}
        <div className="search-header">
          <h1>البحث</h1>
          
          <form onSubmit={handleSearch} className="search-form-large">
            <div className="search-input-wrapper">
              <SearchIcon size={22} className="search-icon" />
              <input
                type="text"
                placeholder="ابحث عن فيلم أو مسلسل..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input-large"
              />
            </div>
            <button type="submit" className="btn btn-primary search-btn">
              بحث
            </button>
          </form>
        </div>

        {/* Results */}
        {query && (
          <div className="search-results">
            <div className="results-header">
              <h2>
                نتائج البحث عن: <span>"{query}"</span>
              </h2>
              {!loading && results.length > 0 && (
                <span className="results-count">{results.length} نتيجة</span>
              )}
            </div>

            <MovieGrid 
              movies={results} 
              loading={loading} 
              title={null}
            />

            {/* Load More */}
            {!loading && hasMore && results.length > 0 && (
              <div className="load-more">
                <button onClick={loadMore} className="btn btn-secondary">
                  تحميل المزيد
                </button>
              </div>
            )}

            {/* No Results */}
            {!loading && results.length === 0 && query && (
              <div className="no-results">
                <SearchIcon size={64} />
                <h3>لا توجد نتائج</h3>
                <p>جرب البحث بكلمات مختلفة</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
