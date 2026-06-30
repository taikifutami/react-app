This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## セットアップ手順

1. このリポジトリをクローンまたはダウンロードします。（済）
2. プロジェクトディレクトリに移動します。

```bash
 cd プロジェクト名
```

### Docker を使用して開発環境を起動

#### 初回の起動や Dockerfile の変更があった場合

```bash
docker-compose up --build
```

・コマンド入力後以下の様に表示されれば成功(コンテナが起動)
[+] Running 1/1
✔ Container react-app-container Recreated 0.1s
Attaching to react-app-container
react-app-container | Welcome to Node.js v18.20.4.
react-app-container | Type ".help" for more information.

・別のターミナルを立ち上げてコンテナ状況を確認して、コンテナに入る（以下参照）

#### 2 回目以降やコードのみの変更があった場合

```bash
docker-compose up
```

## 開発環境での操作方法

### コンテナの状態確認

```bash
docker ps
```

### コンテナに入る

```bash
docker exec -it コンテナ名またはID sh
```

※コンテナ名は通常 docker ps で確認できる

もしくは、sh を使用した方法のコマンド

```bash
docker exec -it react-app-container sh
```

コンテナに入れた場合は以下の様なコンソールになる
/app #

### コンテナ内での操作

依存関係のインストール

```bash
npm install
```

開発サーバーの起動

```bash
npm run dev
```

サーバーが起動すると以下の様に表示されるため、「http://localhost:3000」をクリックし、ブラウザで確認する

▲ Next.js 15.0.1

- Local: http://localhost:3000
- Environments: .env.local

開発サーバーの停止
Ctrl ＋ C

### コンテナから出る

```bash
exit
```

### コンテナの停止

```bash
docker-compose down
```
