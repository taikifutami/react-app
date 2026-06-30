# Dockerfile

FROM node:18-alpine

WORKDIR /app

# 依存関係をインストール（キャッシュ活用）
COPY package*.json ./
RUN npm install

# ソースコードをコピー
COPY . .

# Next.js 15 以降：静的エクスポートを有効化した上でビルド
RUN npm run build

# コンテナ内で完結する目的ではないため、CMDは省略
# このイメージはビルド成果物（out/）を取り出すためのみに使う
