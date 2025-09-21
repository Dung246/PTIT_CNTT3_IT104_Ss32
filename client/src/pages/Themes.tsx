import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../store/reducers/ThemeReducer";
import type { RootState } from "../store/store20";

export default function ThemeToggle() {
const theme = useSelector((state: RootState) => state.theme.theme);
const company = useSelector((state: RootState) => state.company.company);


  const appStyle = {
    backgroundColor: theme === "light" ? "white" : "#222",
    color: theme === "light" ? "black" : "white",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column" as const,
    transition: "all 0.3s ease",
  };

  return (
    <div style={appStyle}>
      <h1>{theme === "light" ? "Chế độ sáng" : "Chế độ tối"}</h1>
      <label>
        <input
          type="checkbox"
          checked={theme === "dark"}
          onChange={() => dispatch(toggleTheme())}
        />
        Dark mode
      </label>
    </div>
  );
}
