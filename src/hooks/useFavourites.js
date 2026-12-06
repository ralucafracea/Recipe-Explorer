import { useContext } from 'react';
import { FavouritesContext } from '../context/favouritesContext.js';

function useFavourites() {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error('useFavourites must be used inside FavouritesProvider');
  }
  return context;
}

export default useFavourites;