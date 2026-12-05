import { useSearchParams } from 'react-router-dom';
import { Typography, Box } from '@mui/material';
import FilterSelect from '../components/FilterSelect.jsx';
import RecipeGrid from '../components/RecipeGrid.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import useFetch from '../hooks/useFetch.js';
import {
  categoriesUrl,
  areasUrl,
  byCategoryUrl,
  byAreaUrl,
  toNameList,
  toRecipeSummaries,
} from '../api/mealdb.js';

function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || '';
  const area = searchParams.get('area') || '';
  const selected = category || area;

  // Listele pentru dropdown-uri
  const categoriesFetch = useFetch(categoriesUrl);
  const areasFetch = useFetch(areasUrl);
  const categories = toNameList(categoriesFetch.data, 'strCategory');
  const areas = toNameList(areasFetch.data, 'strArea');
  const listsError = categoriesFetch.error || areasFetch.error;

  // Rețetele pentru ce s-a ales
  let resultsUrl = null;
  if (category) resultsUrl = byCategoryUrl(category);
  else if (area) resultsUrl = byAreaUrl(area);

  const { data, loading, error, retry } = useFetch(resultsUrl);
  const recipes = toRecipeSummaries(data);

  // Se poate alege doar una: categoria SAU zona
  function handleCategoryChange(value) {
    setSearchParams(value ? { category: value } : {});
  }

  function handleAreaChange(value) {
    setSearchParams(value ? { area: value } : {});
  }

  function retryLists() {
    categoriesFetch.retry();
    areasFetch.retry();
  }

  return (
    <>
      <Typography variant="h1">Browse recipes</Typography>

      {listsError ? (
        <StatusMessage type="error" message={listsError} onRetry={retryLists} />
      ) : (
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3, mt: 4 }}>
          <FilterSelect
            id="category"
            label="Category"
            value={category}
            options={categories}
            onChange={handleCategoryChange}
            disabled={categoriesFetch.loading}
          />
          <FilterSelect
            id="area"
            label="Area"
            value={area}
            options={areas}
            onChange={handleAreaChange}
            disabled={areasFetch.loading}
          />
        </Box>
      )}

      <Box component="section" sx={{ mt: 5 }} aria-label="Browse results">
        {!selected && <StatusMessage type="empty" message="Choose a category or an area to see recipes." />}

        {loading && <StatusMessage type="loading" message="Loading recipes..." />}

        {error && <StatusMessage type="error" message={error} onRetry={retry} />}

        {data && recipes.length === 0 && (
          <StatusMessage type="empty" message={`No recipes found for "${selected}".`} />
        )}

        {recipes.length > 0 && (
          <>
            <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
              Results for "{selected}"
            </Typography>
            <RecipeGrid recipes={recipes} />
          </>
        )}
      </Box>
    </>
  );
}

export default BrowsePage;