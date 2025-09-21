import { createStore } from 'redux';
const ADD_RANDOM_NUMBER = 'ADD_RANDOM_NUMBER';
export const addRandomNumber = (number: number) => ({
  type: ADD_RANDOM_NUMBER,
  payload: number,
});
export type RandomNumberState = number[];
const initialState: RandomNumberState = [];
const randomNumberReducer = (state = initialState, action: any): RandomNumberState => {
  switch (action.type) {
    case ADD_RANDOM_NUMBER:
      return [...state, action.payload];
    default:
      return state;
  }
};
export const randomNumberStore = createStore(randomNumberReducer);
