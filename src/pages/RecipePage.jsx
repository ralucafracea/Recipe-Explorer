import NoteForm from '../components/NoteForm.jsx';
import FavouriteButton from '../components/FavouriteButton.jsx';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { Typography, Box, Button } from '@mui/material';
import IngredientList from '../components/IngredientList.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import useFetch from '../hooks/useFetch.js';
import { recipeUrl, toRecipe } from '../api/mealdb.js';

function RecipePage() {
  const { id } = useParams();
  const { data, loading, error, retry } = useFetch(recipeUrl(id));
  const recipe = toRecipe(data);

  if (loading) {
    return <StatusMessage type="loading" message="Loading recipe..." />;
  }

  if (error) {
    return <StatusMessage type="error" message={error} onRetry={retry} />;
  }

  if (!recipe) {
    return (
      <>
        <StatusMessage type="empty" message="Recipe not found. The link may be wrong or the recipe was removed." />
        <Button variant="contained" component={RouterLink} to="/">
          Back to search
        </Button>
      </>
    );
  }

    const steps = recipe.instructions
    .split(/\r?\n/)
    .map((step) => step.trim().replace(/^\d+[.)]\s*/, ''))
    .filter((step) => step && !/^step\s*\d+$/i.test(step));

  const subtitle = [recipe.category, recipe.area].filter(Boolean).join(' · ');

  return (
    <Box component="article">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
        <Typography variant="h2" component="h1">
          {recipe.name}
        </Typography>
        <FavouriteButton recipe={recipe} />
      </Box>
            {subtitle && (
        <Typography
          color="text.secondary"
          sx={{ mt: 1, fontFamily: '"DM Serif Display", serif', fontSize: '1.3rem' }}
        >
          {subtitle}
        </Typography>
      )}

      <Box
        sx={{
          mt: 4,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '380px 1fr' },
          gap: 4,
          alignItems: 'start',
        }}
      >
        {recipe.image ? (
          <Box
            component="img"
            src={recipe.image}
            alt={recipe.name}
            sx={{ width: '100%', borderRadius: 4, display: 'block' }}
          />
        ) : (
          <Box
            sx={{ aspectRatio: '1', bgcolor: 'grey.300', borderRadius: 4, display: 'grid', placeItems: 'center' }}
          >
            <Typography color="text.secondary">No image available</Typography>
          </Box>
        )}

        <Box component="section">
          <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
            Ingredients
          </Typography>
          <IngredientList ingredients={recipe.ingredients} />
        </Box>
      </Box>

      <Box component="section" sx={{ mt: 5 }}>
        <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
          Instructions
        </Typography>
          {steps.length > 0 ? (
          <Box component="ol" sx={{ pl: 3, m: 0, '& li::marker': { fontWeight: 700 } }}>
            {steps.map((step, index) => (
              <Typography
                component="li"
                key={index}
                sx={{ mb: 1, lineHeight: 1.6, fontFamily: '"Baskervville", serif', fontWeight: 500,fontVariantNumeric: 'lining-nums' }}
              >
                {step}
              </Typography>
            ))}
          </Box>
        ) : (
          <Typography color="text.secondary">No instructions available.</Typography>
        )}
      </Box>
      <NoteForm key={recipe.id} recipeId={recipe.id} />
    </Box>
  );
}

export default RecipePage;