import { useEffect, useReducer } from 'react';
import { FavouritesContext } from './favouritesContext.js';
import { favouritesReducer, initialState } from './favouritesReducer.js';

const STORAGE_KEY = 'recipe-explorer-favourites';

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return initialState;

    const parsed = JSON.parse(stored);
    return {
      favourites: Array.isArray(parsed.favourites) ? parsed.favourites : [],
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
    };
  } catch {
    return initialState;
  }
}

function FavouritesProvider({ children }) {
  const [state, dispatch] = useReducer(favouritesReducer, initialState, loadState);

 useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
        // localStorage can be full or blocked; the app keeps working without saving
    }
  }, [state]);

  const value = {
    favourites: state.favourites,
    isFavourite: (id) => state.favourites.some((item) => item.id === id),
    addFavourite: (recipe) =>
    dispatch({ type: 'ADD_FAVOURITE', recipe: { id: recipe.id, name: recipe.name, image: recipe.image } }),
    removeFavourite: (id) => dispatch({ type: 'REMOVE_FAVOURITE', id }),
    getNote: (id) => state.notes[id] || null,
    saveNote: (id, text) => dispatch({ type: 'SAVE_NOTE', id, text, updatedAt: new Date().toISOString() }),
    deleteNote: (id) => dispatch({ type: 'DELETE_NOTE', id }),
};

  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>;
}

export default FavouritesProvider;