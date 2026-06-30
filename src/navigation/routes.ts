export type Route = {
  path: string;   // ページのURL
  label: string;  // 画面上部のナビゲーションに表示する文字
};
export const routes: Route[] = [
  { path: "/", label: "Home" },
  { path: "/create", label: "Create" },
  { path: "/show", label: "Show" },
];
