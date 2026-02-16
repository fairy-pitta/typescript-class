// Day 30: 模範解答 - Express APIサーバー
// 実行方法: npx tsx exercises/answer-server.ts
// ブラウザで http://localhost:3000/answer-index.html にアクセス
// 停止: Ctrl+C

import express, { Request, Response, NextFunction } from "express";
import path from "path";
import { Todo, CreateTodoRequest, ApiResponse } from "./answer-types";

const app = express();
const PORT = 3000;

// --- ミドルウェア ---

// JSONリクエストボディのパース
app.use(express.json());

// 静的ファイル配信（HTML, CSS, JSなどを配信）
app.use(express.static(path.join(import.meta.dirname)));

// リクエストログミドルウェア
const logger = (req: Request, res: Response, next: NextFunction): void => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.path}`);
  next();
};

app.use(logger);

// --- データストア ---

const todos: Todo[] = [];
let nextId = 1;

// --- APIルート ---

// GET /api/todos - TODO一覧を取得
app.get("/api/todos", (req: Request, res: Response) => {
  const response: ApiResponse<Todo[]> = {
    success: true,
    data: todos,
  };
  res.json(response);
});

// GET /api/todos/:id - 指定IDのTODOを取得
app.get("/api/todos/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    const response: ApiResponse<never> = {
      success: false,
      error: "TODOが見つかりません",
    };
    res.status(404).json(response);
    return;
  }

  const response: ApiResponse<Todo> = {
    success: true,
    data: todo,
  };
  res.json(response);
});

// POST /api/todos - 新しいTODOを作成
app.post("/api/todos", (req: Request, res: Response) => {
  const { title }: CreateTodoRequest = req.body;

  // バリデーション
  if (!title || typeof title !== "string" || title.trim() === "") {
    const response: ApiResponse<never> = {
      success: false,
      error: "title は空でない文字列である必要があります",
    };
    res.status(400).json(response);
    return;
  }

  // 新しいTODOを作成
  const newTodo: Todo = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);

  const response: ApiResponse<Todo> = {
    success: true,
    data: newTodo,
  };
  res.status(201).json(response);
});

// DELETE /api/todos/:id - TODOを削除
app.delete("/api/todos/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    const response: ApiResponse<never> = {
      success: false,
      error: "TODOが見つかりません",
    };
    res.status(404).json(response);
    return;
  }

  const deletedTodo = todos.splice(index, 1)[0];

  const response: ApiResponse<Todo> = {
    success: true,
    data: deletedTodo,
  };
  res.json(response);
});

// --- エラーハンドリングミドルウェア ---

const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error(`エラー発生: ${err.message}`);

  const response: ApiResponse<never> = {
    success: false,
    error: "サーバー内部エラーが発生しました",
  };
  res.status(500).json(response);
};

app.use(errorHandler);

// --- サーバー起動 ---

app.listen(PORT, () => {
  console.log("===========================================");
  console.log("  TODO アプリ サーバー起動");
  console.log("===========================================");
  console.log(`  URL: http://localhost:${PORT}/answer-index.html`);
  console.log("");
  console.log("  API エンドポイント:");
  console.log(`    GET    http://localhost:${PORT}/api/todos`);
  console.log(`    GET    http://localhost:${PORT}/api/todos/:id`);
  console.log(`    POST   http://localhost:${PORT}/api/todos`);
  console.log(`    DELETE http://localhost:${PORT}/api/todos/:id`);
  console.log("");
  console.log("  停止: Ctrl+C");
  console.log("===========================================");
});
