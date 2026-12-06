import { IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import useFavourites from '../hooks/useFavourites.js';

function FavouriteButton({ recipe }) {
  const { isFavourite, addFavourite, removeFavourite } = useFavourites();
  const saved = isFavourite(recipe.id);

  function handleClick() {
    if (saved) removeFavourite(recipe.id);
    else addFavourite(recipe);
  }

  return (
    <IconButton
      onClick={handleClick}
      aria-label={saved ? 'Remove from favourites' : 'Add to favourites'}
      size="large"
      sx={{ color: 'text.primary' }}
    >
      {saved ? <FavoriteIcon fontSize="large" /> : <FavoriteBorderIcon fontSize="large" />}
    </IconButton>
  );
}

export default FavouriteButton;