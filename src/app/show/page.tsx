"use client";

import useSWR from "swr";
import axios from "axios";
import { useState } from "react";
import Alert from "../../components/Alert";
import UpdateModal from "../../components/UpdateModal";

const fetcher = (url: string) =>
  axios.get(url).then((res) => res.data.Items);

const ShowForm = () => {
  const [values, setValues] = useState<any>({});
  const [modal, setModal] = useState(false);
  const [updateAlertFlg, setUpdateAlertFlg] = useState(false);
  const [deleteAlertFlg, setDeleteAlertFlg] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // モーダル開く
  const openModal = (customer: any) => {
    setValues(customer);
    setModal(true);
  };

  // モーダル閉じる
  const closeModal = () => {
    setModal(false);
  };

  // データ取得
  const {
    data: customers,
    error,
    isLoading,
  } = useSWR(
    `${process.env.NEXT_PUBLIC_GET_API}?refresh=${refreshKey}`,
    fetcher
  );

  // 日付変換
  const unixTimeConversion = (unixTime: number) => {
    const dateTime = new Date(unixTime);
    return `${dateTime.toLocaleDateString()} ${dateTime.toLocaleTimeString()}`;
  };



  // 検索用state
  const [keyword, setKeyword] = useState("");

  // フィルタ処理
  const filterCustomer = () => {
    if (!keyword) return customers ?? [];
    return (customers ?? []).filter(
      (customer: any) =>
        customer.customer.includes(keyword) ||
        customer.email.includes(keyword)
    );
  };


  // 再取得
  const triggerRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  // 削除処理
  const destroyEmail = async (email: string) => {
    try {
      await axios.delete(process.env.NEXT_PUBLIC_DESTROY_API!, {
        params: { email },
        headers: { "Content-Type": "application/json" },
      });

      setDeleteAlertFlg(true);
      triggerRefresh();

      console.log("NEXT_PUBLIC_DESTROY_API SUCCESS");
    } catch (error) {
      console.error("NEXT_PUBLIC_DESTROY_API FAIL", error);
    }
  };

  if (error) {
    return <Alert className="danger" message="データの取得に失敗しました" />;
  }

  return (
    <div className="container">
            {/* 検索フォーム */}
      <form>
        <div className="form-group">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="form-control"
            type="text"
            placeholder="顧客名またはメールアドレスで検索ができます！"
          />
        </div>
      </form>
      {isLoading ? (
        <div>Loading...</div>
      ) : customers && customers.length > 0 ? (
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>顧客名</th>
              <th>メールアドレス</th>
              <th>住所</th>
              <th>電話番号</th>
              <th>検討車種</th>
              <th>見込み度</th>
              <th>登録日時</th>
              <th>更新</th>
              <th>削除</th>
            </tr>
          </thead>

          <tbody>
            {filterCustomer().map((customer: any, key: number) => (
              <tr key={customer.create_date || key}>
                <td>{key + 1}</td>
                <td>{customer.customer}</td>
                <td>{customer.email}</td>
                <td>{customer.address}</td>
                <td>{customer.tel}</td>
                <td>{customer.car}</td>
                <td>{customer.prospect}</td>
                <td>{unixTimeConversion(customer.create_date)}</td>

                {/* 更新 */}
                <td>
                  <button
                    onClick={() => openModal(customer)}
                    className="btn btn-success"
                  >
                    更新
                  </button>
                </td>

                {/* 削除 */}
                <td>
                  <button
                    onClick={() => destroyEmail(customer.email)}
                    className="btn btn-danger"
                  >
                    削除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <Alert className="danger" message="顧客データはありません！" />
      )}

      {/* 更新モーダル */}
      {modal && (
        <UpdateModal
          values={values}
          onClose={closeModal}
          onUpdateSuccess={() => {
            setUpdateAlertFlg(true);
            triggerRefresh();
          }}
          onSetWatchFlg={triggerRefresh}
        />
      )}

      {/* 更新アラート */}
      {updateAlertFlg && (
        <Alert className="success" message="更新が完了しました！" />
      )}

      {/* 削除アラート */}
      {deleteAlertFlg && (
        <Alert className="danger" message="削除が完了しました！" />
      )}

    </div>
  );
};

export default ShowForm;