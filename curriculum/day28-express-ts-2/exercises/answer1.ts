// Day 28: 模範解答 - TODO APIの拡張
// 実行方法: npx tsx exercises/answer1.ts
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

// リクエストログミドルウェア
const logger = (req: Request, res: Response, next: NextFunction): void => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.path}`);
  next();
};

// バリデーションミドルウェア
const validateTodo = (req: Request, res: Response, next: NextFunction): void => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    res.status(400).json({
      error: "バリデーションエラー",
      message: "title は空でない文字列である必要があります",
    });
    return;
  }

  next();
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

// DELETE /todos/:id - 指定IDのTODOを削除
app.delete("/todos/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    res.status(404).json({ error: "TODOが見つかりません" });
    return;
  }

  const deletedTodo = todos.splice(index, 1)[0];
  res.json({ message: "削除しました", todo: deletedTodo });
});

// エラーハンドリングミドルウェア（必ず最後に登録）
const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error(`エラー発生: ${err.message}`);
  res.status(500).json({
    error: "サーバーエラー",
    message: "予期しないエラーが発生しました",
  });
};

app.use(errorHandler);

// サーバーを起動
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`サーバーが http://localhost:${PORT} で起動しました`);
  console.log("");
  console.log("テスト用コマンド:");
  console.log('  curl http://localhost:3000/todos');
  console.log('  curl -X POST http://localhost:3000/todos -H "Content-Type: application/json" -d \'{"title": "TypeScriptを学ぶ"}\'');
  console.log('  curl -X POST http://localhost:3000/todos -H "Content-Type: application/json" -d \'{"title": ""}\'');
  console.log('  curl http://localhost:3000/todos/1');
  console.log('  curl -X DELETE http://localhost:3000/todos/1');
});
