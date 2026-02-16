// Day 27: 演習 - 簡単なTODO API
// 実行方法: npx tsx exercises/exercise1.ts
// テスト: 別ターミナルで curl コマンドを実行
// 停止: Ctrl+C

// TODO: express をインポートしてください
// import express, { Request, Response } from "express";

// TODO: express アプリケーションを作成してください
// const app = ...

// TODO: JSONリクエストボディをパースするミドルウェアを設定してください
// ヒント: app.use(express.json())

// TODOの型定義
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

// TODO: TODOデータを格納する配列と、ID管理用の変数を定義してください
// const todos: Todo[] = [];
// let nextId = 1;

// --- ルート定義 ---

// TODO: GET /todos - TODO一覧を取得するルートを実装してください
// - res.json() で todos 配列を返す


// TODO: GET /todos/:id - 指定IDのTODOを取得するルートを実装してください
// - req.params.id を Number() で数値に変換
// - todos.find() で該当するTODOを検索
// - 見つからない場合は 404 ステータスでエラーを返す


// TODO: POST /todos - 新しいTODOを追加するルートを実装してください
// - req.body から title を取得
// - title がない場合は 400 ステータスでエラーを返す
// - 新しい Todo オブジェクトを作成して配列に追加
// - 201 ステータスで新しい TODO を返す


// TODO: サーバーを起動してください（ポート3000）
// app.listen(3000, () => {
//   console.log("サーバーが http://localhost:3000 で起動しました");
// });
