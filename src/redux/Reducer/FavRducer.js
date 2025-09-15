const INITIAL_STATE = {
     movies: [] 
    };

export default function FavReducer(state = INITIAL_STATE, action) {
  switch (action.type) {

    case "ADD_TO_FAV":
     
      if (state.movies.some(m => m.title === action.payload.title)) {
        return state;
      }
      return {
        ...state,
        movies: [...state.movies, action.payload],
      };

    case "REMOVE_FROM_FAV":
      return {
        ...state,
        movies: state.movies.filter(m => m.title !== action.payload),
      };

    default:
      return state;
  }
}
