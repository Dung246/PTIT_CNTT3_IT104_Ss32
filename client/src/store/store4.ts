import { createStore } from "redux";
import { authReducer } from "../store/reducers/authReducer";

export const store = createStore(authReducer);
export type RootState = ReturnType<typeof store.getState>;
