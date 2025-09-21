const LOGIN = "LOGIN";
const LOGOUT = "LOGOUT";

export const loginUser = (payload: { email: string; password: string }) => ({
  type: LOGIN,
  payload,
});

export const logoutUser = () => ({
  type: LOGOUT,
});
const initialState = {
  email: "",
  password: "",
  isLoggedIn: false,
};
export const authReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case LOGIN:
      return {
        ...state,
        email: action.payload.email,
        password: action.payload.password,
        isLoggedIn: true,
      };
    case LOGOUT:
      return {
        ...initialState,
      };
    default:
      return state;
  }
};
