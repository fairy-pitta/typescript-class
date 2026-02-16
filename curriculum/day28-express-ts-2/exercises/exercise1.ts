// Day 28: 演習 - TODO APIの拡張
// 実行方法: npx tsx exercises/exercise1.ts
// テスト: 別ターミナルで curl コマンドを実行
// 停止: Ctrl+C

import express, { Request, Response, NextFunction } from "express";

const app = express();
app.use(express.json());

// TODOの型定義
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

// データ格納用
const todos: Todo[] = [];
let nextId = 1;

// --- ミドルウェア定義 ---

// TODO: リクエストログミドルウェアを実装してください
// - 現在時刻、HTTPメソッド、パスをコンソールに出力する
// - 例: [2025-01-01T00:00:00.000Z] GET /todos
// - 最後に next() を呼ぶのを忘れずに
const logger = (req: Request, res: Response, next: NextFunction): void => {
  // ここに実装
};

// TODO: バリデーションミドルウェアを実装してください
// - req.body.title が存在し、空文字でないことをチェック
// - 不正な場合は 400 ステータスでエラーレスポンスを返す
// - 正常な場合は next() を呼ぶ
const validateTodo = (req: Request, res: Response, next: NextFunction): void => {
  // ここに実装
};

// すべてのルートにログミドルウェアを適用
app.use(logger);

// --- ルート定義 ---

// GET /todos - TODO一覧を取得
app.get("/todos", (req: Request, res: Response) => {
  res.json(todos);
});

// GET /todos/:id - 指定IDのTODOを取得
app.get("/todos/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    res.status(404).json({ error: "TODOが見つかりません" });
    return;
  }

  res.json(todo);
});

// POST /todos - 新しいTODOを追加（バリデーションミドルウェア付き）
app.post("/todos", validateTodo, (req: Request, res: Response) => {
  const { title } = req.body;

  const newTodo: Todo = {
    id: nextId++,
    title: title.trim(),
    completed: false,
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// TODO: DELETE /todos/:id - 指定IDのTODOを削除するルートを実装してください
// - req.params.id を数値に変換
// - findIndex() で該当TODOの位置を探す
// - 見つからない場合は 404 を返す
// - splice() で配列から削除し、削除したTODOを返す


// TODO: エラーハンドリングミドルウェアを実装してください
// - 引数は4つ: (err: Error, req: Request, res: Response, next: NextFunction)
// - エラーメッセージをコンソールに出力
// - 500 ステータスでエラーレスポンスを返す
// - app.use() で最後に登録する


// サーバーを起動
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`サーバーが http://localhost:${PORT} で起動しました`);
});
