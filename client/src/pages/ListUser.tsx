import React from 'react';
import { Provider, useSelector } from 'react-redux';
import { store2 } from '../store/reducers/store2';
import type { User } from '../store/reducers/store2';
type RootState = User[];
const ListUserContent = () => {
  const users = useSelector((state: RootState) => state);

  return (
    <div>
      <h3>Danh sách người dùng</h3>
      <table border={1} cellPadding={10} style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.userName}</td>
              <td>{user.gender}</td>
              <td>{user.dateBirth}</td>
              <td>{user.address}</td>
              <td>
                <button>Sửa</button> <button>Xoá</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const ListUser = () => (
  <Provider store={store2}>
    <ListUserContent />
  </Provider>
);

export default ListUser;
