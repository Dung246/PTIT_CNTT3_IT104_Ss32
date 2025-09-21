import { createStore } from 'redux';
export interface UserState {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
}
const initialState: UserState = {
  id: 1,
  userName: 'Nguyễn Văn Nam',
  gender: 'Nam',
  dateBirth: '20/03/2023',
  address: 'Thanh Xuân, Hà Nội',
};
const userReducer = (state = initialState, action: any): UserState => {
  switch (action.type) {
    default:
      return state;
  }
};
export const store = createStore(userReducer);
