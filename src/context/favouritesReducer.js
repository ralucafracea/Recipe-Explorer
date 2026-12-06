export const initialState = {
  favourites: [],
  notes: {},
};

export function favouritesReducer(state, action) {
  switch (action.type) {
    case 'ADD_FAVOURITE': {
      const exists = state.favourites.some((item) => item.id === action.recipe.id);
      if (exists) return state;
      return { ...state, favourites: [...state.favourites, action.recipe] };
    }

    case 'REMOVE_FAVOURITE':
      return { ...state, favourites: state.favourites.filter((item) => item.id !== action.id) };

    default:
      return state;
  }
}