"use client";
import { useReducer, useState } from "react";
import axios from "axios";
import Alert from "../../components/Alert";
import { validRequired } from "../../utils/validate";

// 初期状態（全フォーム項目を1つのオブジェクトで管理）
const initialState = {
  customer: "",
  email: "",
  address: "",
  tel: "",
  car: "",
  prospect: "",
};

// アクションの型定義（フィールドの更新 or リセット）
type Action =
  | { type: "SET_FIELD"; field: string; value: string }
  | { type: "RESET" };

// useReducer用のreducer関数
const formReducer = (state: typeof initialState, action: Action) => {
  switch (action.type) {
    case "SET_FIELD":
      // 任意のフィールドだけ更新
      return { ...state, [action.field]: action.value };
    case "RESET":
      // 全フィールドを初期化
      return initialState;
    default:
      return state;
  }
};

const CreateForm = () => {
  // useReducerでフォームの全状態を一括管理
  const [state, dispatch] = useReducer(formReducer, initialState);

  // アラート表示用の状態
  const [alertFlg, setAlertFlg] = useState(false);

  // エラーメッセージ
  const [errorMessage, setErrorMessage] = useState("");

  // 各inputのonChange時に呼び出す関数
  const handleChange = (field: string, value: string) => {
    dispatch({ type: "SET_FIELD", field, value });
  };

  // 全項目が入力済みか確認
  const validAll = () => {
    return Object.values(state).every(validRequired);
  };

  // 登録処理（submit）
const submit = async (e: React.FormEvent) => {
  e.preventDefault();
   console.log("submit開始");
  setErrorMessage("");

  if (state.customer.length < 2 || state.customer.length > 20) {
    setErrorMessage("顧客名は2～20文字で入力してください。");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(state.email)) {
    setErrorMessage("メールアドレスの形式が正しくありません。");
    return;
  }

  const telRegex = /^\d{10,11}$/;

  if (!telRegex.test(state.tel)) {
    setErrorMessage("電話番号は10～11桁の数字で入力してください。");
    return;
  }



  console.log("バリデーション通過");
  try {
    await axios.post(
      process.env.NEXT_PUBLIC_CREATE_API!,
      state,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    dispatch({ type: "RESET" });
    setAlertFlg(true);
  } catch (error) {
    console.error(error);
  }
};
  return (
    <div className="CreateForm">
      <div className="container">
        {/* 登録成功時のアラート表示 */}
        {alertFlg && (
          <Alert className="primary" message="登録が完了しました！" />
        )}
        {/* エラー表示 */}
        {errorMessage && (
          <Alert className="danger" message={errorMessage} />
        )}

        <form onSubmit={submit}>
          {/* 共通項目のループレンダリング */}
          {[
            { label: "顧客名", name: "customer", placeholder: "Enter customer" },
            { label: "メールアドレス", name: "email", placeholder: "Enter email" },
            { label: "住所", name: "address", placeholder: "Enter address" },
            { label: "電話番号", name: "tel", placeholder: "Enter tel" },
            { label: "検討車種", name: "car", placeholder: "Enter car" },
          ].map((field) => (
            <div className="form-group" key={field.name}>
              <label htmlFor={field.name}>{field.label}</label>
              <input
                value={(state as any)[field.name]} // 各項目の値をstateから取得
                onChange={(e) => handleChange(field.name, e.target.value)} // dispatchで更新
                type="text"
                name={field.name}
                className={`form-control ${
                  validRequired((state as any)[field.name]) ? "is-valid" : "is-invalid"
                }`}
                id={field.name}
                placeholder={field.placeholder}
                required
              />
              <div className="valid-feedback">OK</div>
              <div className="invalid-feedback">{field.label}を入力して下さい</div>
            </div>
          ))}

          {/* 見込み度（select） */}
          <div className="form-group">
            <label htmlFor="prospect">見込み度</label>
            <select
              value={state.prospect}
              onChange={(e) => handleChange("prospect", e.target.value)}
              className={`form-control ${
                validRequired(state.prospect) ? "is-valid" : "is-invalid"
              }`}
              id="prospect"
              required
            >
              <option value="" disabled>
                選択してください
              </option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
            <div className="valid-feedback">OK</div>
            <div className="invalid-feedback">見込み度を選択して下さい</div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={!validAll()} // 入力不備があるときは送信ボタンを無効化
          >
            登録
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateForm;
