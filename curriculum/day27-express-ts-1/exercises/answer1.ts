// Day 27: 模範解答 - 簡単なTODO API
// 実行方法: npx tsx exercises/answer1.ts
// テスト: 別ターミナルで curl コマンドを実行
// 停止: Ctrl+C

import express, { Request, Response } from "express";

const app = express();

// JSONリクエストボディをパースするミドルウェア
app.use(express.json());

// TODOの型定義
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

// TODOデータを格納する配列とID管理用の変数
const todos: Todo[] = [];
let nextId = 1;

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

// POST /todos - 新しいTODOを追加
app.post("/todos", (req: Request, res: Response) => {
  const { title } = req.body;

  if (!title) {
    res.status(400).json({ error: "title は必須です" });
    return;
  }

  const newTodo: Todo = {
    id: nextId++,
    title,
    completed: false,
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// サーバーを起動
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`サーバーが http://localhost:${PORT} で起動しました`);
  console.log("");
  console.log("テスト用コマンド:");
  console.log('  curl http://localhost:3000/todos');
  console.log('  curl -X POST http://localhost:3000/todos -H "Content-Type: application/json" -d \'{"title": "TypeScriptを学ぶ"}\'');
  console.log('  curl http://localhost:3000/todos/1');
});
