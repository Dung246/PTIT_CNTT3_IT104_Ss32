import { createStore } from 'redux';
export interface User {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
}
const initialState: User[] = [
  {
    id: 1,
    userName: 'Nguyễn Văn A',
    gender: 'Nam',
    dateBirth: '20/11/2023',
    address: 'Thanh Xuân, Hà Nội',
  },
  {
    id: 2,
    userName: 'Nguyễn Thị B',
    gender: 'Nữ',
    dateBirth: '20/11/2023',
    address: 'Cầu Giấy, Hà Nội',
  },
];
const userReducer = (state = initialState, action: any): User[] => {
  switch (action.type) {
    default:
      return state;
  }
};
export const store2 = createStore(userReducer);
