// Day 30: 演習 - Express APIサーバー
// 実行方法: npx tsx exercises/exercise-server.ts
// ブラウザで http://localhost:3000 にアクセス
// 停止: Ctrl+C

import express, { Request, Response, NextFunction } from "express";
import path from "path";

// TODO: 型定義ファイルから型をインポートしてください
// import { Todo, CreateTodoRequest, ApiResponse } from "./exercise-types";

const app = express();
const PORT = 3000;

// ミドルウェア
app.use(express.json());

// TODO: 静的ファイル配信のミドルウェアを設定してください
// ヒント: app.use(express.static(...))
// exercise-index.html を配信するために、このファイルと同じディレクトリを指定
// app.use(express.static(path.join(import.meta.dirname)));

// データストア
// const todos: Todo[] = [];
// let nextId = 1;

// TODO: リクエストログミドルウェアを実装してください
// const logger = (req: Request, res: Response, next: NextFunction): void => {
//   ここに実装
// };
// app.use(logger);

// --- API ルート ---

// TODO: GET /api/todos - TODO一覧を取得するルートを実装してください
// - ApiResponse<Todo[]> 型でレスポンスを返す


// TODO: POST /api/todos - 新しいTODOを作成するルートを実装してください
// - req.body から title を取得
// - バリデーション: title が空でないことをチェック
// - 新しい Todo を作成して配列に追加
// - 201 ステータスで ApiResponse<Todo> を返す


// TODO: DELETE /api/todos/:id - TODOを削除するルートを実装してください
// - req.params.id からIDを取得
// - 該当するTODOを配列から削除
// - 見つからない場合は 404 を返す


// TODO: エラーハンドリングミドルウェアを実装してください
// const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction): void => {
//   ここに実装
// };
// app.use(errorHandler);

// サーバー起動
app.listen(PORT, () => {
  console.log(`サーバーが http://localhost:${PORT} で起動しました`);
  console.log("ブラウザで http://localhost:3000/exercise-index.html にアクセスしてください");
});
