# ポートフォリオサイト

Reactを使用して作成したポートフォリオサイトです。

自身のプロフィールや制作したアプリ・Webサイトを紹介しています。
シンプルで見やすいデザインを意識し、日本語・英語の切り替えや、訪問者が拍手を送れるWeb拍手機能などを実装しています。

[English version](./README.md)

## Live Demo

[ポートフォリオサイトを見る](https://misa-dev.vercel.app/)

## 主な機能

- レスポンシブデザイン
- 日本語・英語切り替え
- スムーズスクロール
- プロフィール・プロジェクト紹介
- モーダルによるプロジェクト詳細表示
- Web拍手機能（Firebase Authenticationを使用しない匿名アクセス・Cloud Firestoreによる拍手数のリアルタイム共有・更新）
- お問い合わせセクション

## 使用技術

- React
- JavaScript
- HTML
- CSS
- Vite
- React Icons
- Firebase
- Cloud Firestore
- Git
- GitHub
- Vercel

## 起動方法

```bash
npm install
npm run dev
```

### Firebaseの設定

本プロジェクトでは、Firebase Firestoreを利用しています。

開発環境で実行する場合は、プロジェクトルートに `.env.local` を作成し、Firebaseの設定値を記入してください。

`.env.example` を参考に、以下の環境変数を設定してください。

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Firebaseの設定値はFirebaseコンソールから取得できます。
