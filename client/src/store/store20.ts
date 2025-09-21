import { createStore } from "redux";
import { themeReducer } from "../store/reducers/ThemeReducer";

export const store = createStore(themeReducer);
export type RootState = ReturnType<typeof store.getState>;