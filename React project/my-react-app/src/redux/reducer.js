
import {
  ADD_CASE,
  UPDATE_CASE,
  DELETE_CASE,
  SET_USERS,
} from "./actionTypes";

const caseInitialState = {
  cases: [
    { id: 1024, title: "State vs Johnson", category: "Criminal", status: "Pending" },
    { id: 1025, title: "Acme Corp Dispute", category: "Civil", status: "Completed" },
    { id: 1026, title: "Dispute", category: "Insolvency", status: "Pending" },
  ],
};

export const caseReducer = (state = caseInitialState, action) => {
  switch (action.type) {
    case ADD_CASE:
      return { ...state, cases: [...state.cases, action.payload] };

    case UPDATE_CASE:
      return {
        ...state,
        cases: state.cases.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
      };

    case DELETE_CASE:
      return {
        ...state,
        cases: state.cases.filter((c) => c.id !== action.payload),
      };

    default:
      return state;
  }
};

const userInitialState = {
  list: [],
};

export const userReducer = (state = userInitialState, action) => {
  switch (action.type) {
    case SET_USERS:
      return {
        ...state,
        list: action.payload,
      };

    default:
      return state;
  }
};
