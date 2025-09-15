
import { combineReducers } from "redux";
import favoritesReducer from "./FavRducer";

export default combineReducers({
  combineFavorites: favoritesReducer,
});
