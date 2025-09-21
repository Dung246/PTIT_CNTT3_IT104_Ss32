import React from 'react'
import Counter from './pages/Counter'
import Student from './pages/Student'
import Profile from './pages/Profile'
import ListUser from './pages/ListUser'
import RandomNumber from './pages/randoomNum'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "../src/pages/Login";
export default function App() {
  /*
  1.NPM I REACT-REDUX REDUX
  2.Tạo các hàm reducer
  3.Tao rootReduucer
  4.Tạo kho dữ liệu : const store =createStore(rootReducer)
  5.Cung câp dữ liệu cho toàn bộ ứng dụng dùng (Provider store={store})
  ***************************
  6.Muốn lấy dữ liệu trong kho ứng dụng redux => Dùng useSelector để lấy ra 
  7.Khi muốn cập nhật state mới phải chuyền action lên để các hàm reducer xử lí
  const dispatch = useDisPatch()
  dispatch (giá trị phải là object)(
    {
      type:"INCREASE"
    }
  )
    Trong hàm Reducer phải tính toán trả về 1 state mới
  */
  return (
    <div>
       <h1>REDUX</h1>
       <Counter></Counter>
       <hr />
       <Student></Student>
       <hr />
       <Profile></Profile>
       <hr />
       <ListUser></ListUser>
       <hr />
       <Counter></Counter>
       <hr />
       <RandomNumber></RandomNumber>
       <hr />
       <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}
