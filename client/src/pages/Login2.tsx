import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/reducers/authReducer";
import type { RootState } from "../store/store";

export default function Login() {
  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (email && password) {
      dispatch(loginUser({ email, password }));
      alert("Đăng nhập thành công!");
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleLogin}>
        <h2>Đăng nhập</h2>
        <input
          type="email"
          placeholder="Nhập email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Nhập mật khẩu..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Đăng nhập</button>
      </form>
      {auth.isLoggedIn && <p>Xin chào {auth.email}</p>}
    </div>
  );
}

const styles: any = {
  container: { display: "flex", justifyContent: "center", marginTop: "30px" },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "8px",
    width: "300px",
  },
};
