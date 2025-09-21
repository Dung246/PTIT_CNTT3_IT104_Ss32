import { combineReducers } from "redux";
import { reducerCounter } from "./reducerCounter";
import { reducerUser } from "./reducerStudent";


export const rootReducer = combineReducers({
    counter:reducerCounter,
    users:reducerUser
})