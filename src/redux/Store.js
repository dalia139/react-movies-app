import { createStore } from "redux";
import CombinRducer from "./Reducer/CombinRducer";

const store = createStore(CombinRducer); 
export default store;
