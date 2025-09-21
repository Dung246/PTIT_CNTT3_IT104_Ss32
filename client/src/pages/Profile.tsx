import React from 'react';
import { Provider, useSelector } from 'react-redux';
import { store } from '../store/reducers/store';
import type { UserState } from '../store/reducers/store';
type RootState = UserState;
const ProfileContent = () => {
  const user = useSelector((state: RootState) => state);
  return (
    <div>
      <h3>Thông tin cá nhân</h3>
      <p>Id: {user.id}</p>
      <p>Họ và tên: {user.userName}</p>
      <p>Giới tính: {user.gender}</p>
      <p>Ngày sinh: {user.dateBirth}</p>
      <p>Địa chỉ: {user.address}</p>
    </div>
  );
};

const Profile = () => (
  <Provider store={store}>
    <ProfileContent />
  </Provider>
);

export default Profile;