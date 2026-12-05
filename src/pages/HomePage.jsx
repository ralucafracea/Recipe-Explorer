import { useSearchParams } from 'react-router-dom';
import { Typography, Box } from '@mui/material';
import SearchBar from '../components/SearchBar.jsx';
import RecipeGrid from '../components/RecipeGrid.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import useFetch from '../hooks/useFetch.js';
import { searchUrl, toRecipeSummaries } from '../api/mealdb.js';

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const { data, loading, error, retry } = useFetch(query ? searchUrl(query) : null);
  const recipes = toRecipeSummaries(data);

  function handleSearch(term) {
    setSearchParams({ q: term });
  }

  return (
    <>
      <Typography variant="h1">Find a recipe</Typography>
      <Typography color="text.secondary">Good food starts with a little curiosity.</Typography>

      <SearchBar key={query} initialValue={query} onSearch={handleSearch} />

      {query && (
        <Box component="section" sx={{ mt: 5 }} aria-label="Search results">
          {loading && <StatusMessage type="loading" message="Looking for recipes..." />}

          {error && <StatusMessage type="error" message={error} onRetry={retry} />}

          {data && recipes.length === 0 && (
            <StatusMessage type="empty" message={`No recipes found for "${query}". Try another dish.`} />
          )}

          {recipes.length > 0 && (
            <>
              <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
                Results for "{query}"
              </Typography>
              <RecipeGrid recipes={recipes} />
            </>
          )}
        </Box>
      )}
    </>
  );
}

export default HomePage;