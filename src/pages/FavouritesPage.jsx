import { Link as RouterLink } from 'react-router-dom';
import { Typography, Box, Button } from '@mui/material';
import RecipeGrid from '../components/RecipeGrid.jsx';
import useFavourites from '../hooks/useFavourites.js';

function FavouritesPage() {
  const { favourites } = useFavourites();

  return (
    <>
      <Typography variant="h1">My favourites</Typography>

      {favourites.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Typography variant="h4" component="h2">
            No favourites yet
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
            Save a recipe to find it here later.
          </Typography>
          <Button variant="contained" size="large" component={RouterLink} to="/">
            Search recipes
          </Button>
        </Box>
      ) : (
        <Box sx={{ mt: 4 }}>
          <RecipeGrid recipes={favourites} />
        </Box>
      )}
    </>
  );
}

export default FavouritesPage;