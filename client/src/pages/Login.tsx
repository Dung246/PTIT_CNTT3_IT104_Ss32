import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store3";

export default function Login() {
  const registered = useSelector((state: RootState) => state);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  useEffect(() => {
    if (registered.email && registered.password) {
      setEmail(registered.email);
      setPassword(registered.password);
    }
  }, [registered]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Đăng nhập với:\nEmail: ${email}\nPassword: ${password}`);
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
