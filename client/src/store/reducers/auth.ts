const REGISTER = "REGISTER";
export const registerUser = (payload: { email: string; password: string }) => ({
  type: REGISTER,
  payload,
});
// State mặc định
const initialState = {
  email: "",
  password: "",
};
// Reducer
export const authReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case REGISTER:
      return {
        ...state,
        email: action.payload.email,
        password: action.payload.password,
      };
    default:
      return state;
  }
};
