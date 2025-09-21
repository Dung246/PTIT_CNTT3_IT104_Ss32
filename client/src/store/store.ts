import { createStore } from "redux";
import { companyReducer } from "./reducers/companyReducer";
export const store = createStore(companyReducer);
export type RootState = ReturnType<typeof store.getState>;

