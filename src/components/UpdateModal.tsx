import { useReducer, type FormEvent } from "react";
import axios from "axios";
import "../styles/updateForm.css";

// 初期状態の定義
const initialState = {
  customer: "",
  email: "",
  address: "",
  tel: "",
  car: "",
  prospect: "",
};


type UpdateModalProps = {
  values: any;
  onClose: () => void;
  onUpdateSuccess: () => void;
  onSetWatchFlg: () => void;
};



// reducerのアクションタイプ定義
type Action =
  | { type: "SET_FIELD"; field: string; value: string }
  | { type: "INIT"; payload: typeof initialState };

// reducer関数
const reducer = (
  state: typeof initialState,
  action: Action
): typeof initialState => {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "INIT":
      return { ...action.payload };
    default:
      return state;
  }
};


const UpdateModal = ({
  values,
  onClose,
  onUpdateSuccess,
  onSetWatchFlg,
}: UpdateModalProps)=> {
  // 初期値を reducer にセット
  const [state, dispatch] = useReducer(reducer, initialState, () => ({
    ...initialState,
    ...values,
  }));

  // 入力変更処理
  const handleChange = (field: string, value: string) => {
    dispatch({ type: "SET_FIELD", field, value });
  };

  // 更新処理
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
        await axios.put(process.env.NEXT_PUBLIC_UPDATE_API!, state, {
        headers: { "Content-Type": "application/json" },
      });
      console.log("NEXT_PUBLIC_UPDATE_API SUCCESS");
      onUpdateSuccess();
      onSetWatchFlg();
      onClose();
    } catch (error) {
      console.error("NEXT_PUBLIC_UPDATE_API FAIL", error);
    }
  };

  return (
    <div id="overlay">
      <div id="content">
        <div className="text-end">
          <button type="button" onClick={onClose} className="btn btn-primary">
            閉じる
          </button>
        </div>
        <form onSubmit={submit}>
          {/* 顧客名 */}
          <div className="form-group">
            <label htmlFor="customer">顧客名</label>
            <input
              type="text"
              name="customer"
              className="form-control"
              id="customer"
              value={state.customer}
              onChange={(e) => handleChange("customer", e.target.value)}
              required
            />
          </div>

          {/* メール（変更不可） */}
          <div className="form-group">
            <label htmlFor="email">メールアドレス</label>
            <input
              type="text"
              name="email"
              className="form-control"
              id="email"
              value={state.email}
              readOnly
            />
          </div>

          {/* 住所 */}
          <div className="form-group">
            <label htmlFor="address">住所</label>
            <input
              type="text"
              name="address"
              className="form-control"
              id="address"
              value={state.address}
              onChange={(e) => handleChange("address", e.target.value)}
              required
            />
          </div>

          {/* 電話番号 */}
          <div className="form-group">
            <label htmlFor="tel">電話番号</label>
            <input
              type="text"
              name="tel"
              className="form-control"
              id="tel"
              value={state.tel}
              onChange={(e) => handleChange("tel", e.target.value)}
              required
            />
          </div>

          {/* 車種 */}
          <div className="form-group">
            <label htmlFor="car">検討車種</label>
            <input
              type="text"
              name="car"
              className="form-control"
              id="car"
              value={state.car}
              onChange={(e) => handleChange("car", e.target.value)}
              required
            />
          </div>

          {/* 見込み度 */}
          <div className="form-group">
            <label htmlFor="prospect">見込み度</label>
            <select
              className="form-control"
              id="prospect"
              value={state.prospect}
              onChange={(e) => handleChange("prospect", e.target.value)}
              required
            >
              <option value="">選択してください</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
          </div>

          <button type="submit" className="btn btn-success">
            更新
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateModal;
