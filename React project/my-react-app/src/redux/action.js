
import {
  ADD_CASE,
  UPDATE_CASE,
  DELETE_CASE,
  SET_USERS,
} from "./actionTypes";


export const addCase = (data) => ({
  type: ADD_CASE,
  payload: data,
});

export const updateCase = (data) => ({
  type: UPDATE_CASE,
  payload: data,
});

export const deleteCase = (id) => ({
  type: DELETE_CASE,
  payload: id,
});


export const setUsers = (users) => ({
  type: SET_USERS,
  payload: users,
});
