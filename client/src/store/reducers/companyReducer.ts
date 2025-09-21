const CHANGE_COMPANY = "CHANGE_COMPANY";
export const changeCompany = () => ({
  type: CHANGE_COMPANY,
});
const initialState = {
  company: "Rikkei Academy",
};
export const companyReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case CHANGE_COMPANY:
      return { ...state, company: "RikkeiSoft" };
    default:
      return state;
  }
};
