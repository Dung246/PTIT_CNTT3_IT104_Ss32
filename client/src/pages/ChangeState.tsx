import { useSelector, useDispatch } from "react-redux";
import { changeCompany } from "../store/reducers/companyReducer";
import type { RootState } from "../store/store";

export default function ChangeState() {
  const company = useSelector((state: RootState) => state.company);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>{company}</h2>
      <button onClick={() => dispatch(changeCompany())}>Change state</button>
    </div>
  );
}
