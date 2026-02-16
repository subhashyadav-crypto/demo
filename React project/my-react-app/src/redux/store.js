import { createStore, combineReducers } from "redux";
import { userReducer, caseReducer } from "./reducer";

const rootReducer = combineReducers({
  users: userReducer,
  cases: caseReducer,
});

export const store = createStore(rootReducer);
