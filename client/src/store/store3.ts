import { createStore } from "redux";
import { authReducer } from "../store/reducers/auth";

export const store = createStore(authReducer);

export type RootState = ReturnType<typeof store.getState>;
