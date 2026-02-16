---
day: 28
title: "Express + TypeScript (2)"
prev: "day27-express-ts-1"
next: "day29-frontend"
estimated_minutes: 10
prerequisites: "Express基礎（Day27）、関数型（Day18）、エラーハンドリング（Day15）"
---

# Day 28: Express + TypeScript (2)

<!-- CLAUDE_INSTRUCTIONS
このレッスンを教える際の指針：

1. 対話の流れ
   - Day27の復習から始め、「もっと良いAPIにするには？」という問いかけから入る
   - ミドルウェアの概念を「リクエストが通る関門」として直感的に説明する
   - 自作ミドルウェア→エラーハンドリングミドルウェア→ルーター分割の順で進める
   - Day27で作ったTODO APIを拡張する形で学ばせる

2. 重点ポイント
   - ミドルウェアの next() 関数の役割を丁寧に説明する
   - エラーハンドリングミドルウェアは引数が4つ（err, req, res, next）であることを強調
   - バリデーションの重要性（セキュリティの観点も含めて）
   - ステータスコードの使い分け（200/201/400/404/500）を実践で学ぶ
   - express.Router() によるコードの整理

3. つまずきやすいポイントへの対処法
   - 「ミドルウェアの順番が重要」→ app.use() の呼び出し順を図で説明
   - 「エラーハンドリングミドルウェアが動かない」→ 引数が4つ必要なことを確認
   - 「next() を呼び忘れる」→ リクエストが止まってタイムアウトする原因に
   - 「ルーターのパスがおかしい」→ app.use("/api", router) とrouter.get("/todos") の組み合わせを説明

4. npx tsx で実行。サーバーは Ctrl+C で停止
-->

## 理解パート

### ミドルウェアとは？

ミドルウェアは、リクエストとレスポンスの間に挟まる処理です。リクエストが最終的なルートハンドラに到達する前に、さまざまな処理を実行できます。

```
クライアント → [ミドルウェア1] → [ミドルウェア2] → [ルートハンドラ] → レスポンス
```

Express に最初から備わっているミドルウェアの例：
- `express.json()` - リクエストボディのJSONをパースする
- `express.static()` - 静的ファイルを配信する

### ミドルウェアの基本構造

```typescript
import express, { Request, Response, NextFunction } from "express";

const app = express();

// カスタムミドルウェア：リクエストのログを出力
const logger = (req: Request, res: Response, next: NextFunction): void => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.path}`);
  next(); // 次のミドルウェアまたはルートハンドラに処理を渡す
};

// すべてのルートに適用
app.use(logger);

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "ホーム" });
});

app.listen(3000);
```

**重要：** `next()` を呼ばないと、リクエストがそこで止まってしまいます。

### リクエスト処理時間を計測するミドルウェア

```typescript
import express, { Request, Response, NextFunction } from "express";

const app = express();

// 処理時間を計測するミドルウェア
const timer = (req: Request, res: Response, next: NextFunction): void => {
  const start = Date.now();

  // レスポンスが完了したときに実行
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} - ${duration}ms`);
  });

  next();
};

app.use(timer);
```

### バリデーションミドルウェア

リクエストデータが正しいかチェックするミドルウェアを作れます。

```typescript
import express, { Request, Response, NextFunction } from "express";

const app = express();
app.use(express.json());

// TODOのバリデーションミドルウェア
const validateTodo = (req: Request, res: Response, next: NextFunction): void => {
  const { title } = req.body;

  // title が存在しない、または空文字の場合
  if (!title || typeof title !== "string" || title.trim() === "") {
    res.status(400).json({
      error: "バリデーションエラー",
      message: "title は空でない文字列である必要があります",
    });
    return; // ここで処理を止める（next() を呼ばない）
  }

  next(); // バリデーションOK → 次の処理へ
};

// 特定のルートにだけミドルウェアを適用
app.post("/todos", validateTodo, (req: Request, res: Response) => {
  // ここに来た時点で title は検証済み
  const { title } = req.body;
  res.status(201).json({ id: 1, title: title.trim(), completed: false });
});
```

### エラーハンドリングミドルウェア

通常のミドルウェアとの違いは、**引数が4つ**（err, req, res, next）あることです。

```typescript
import express, { Request, Response, NextFunction } from "express";

const app = express();
app.use(express.json());

// 通常のルート
app.get("/api/data", (req: Request, res: Response) => {
  // 何か問題が起きた場合
  throw new Error("データベース接続エラー");
});

// エラーハンドリングミドルウェア（必ず4つの引数を定義する）
const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error(`エラー発生: ${err.message}`);
  res.status(500).json({
    error: "サーバーエラー",
    message: err.message,
  });
};

// エラーハンドリングミドルウェアは最後に登録する
app.use(errorHandler);

app.listen(3000);
```

**重要ポイント：**
- エラーハンドリングミドルウェアは、引数を必ず4つ書く（使わなくても省略しない）
- `app.use()` の**最後**に登録する
- ルートハンドラで `throw` されたエラーや `next(err)` で渡されたエラーを捕捉する

### ステータスコードの使い分け

```typescript
import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const todos: Todo[] = [
  { id: 1, title: "買い物", completed: false },
];

// 200 OK - 正常にデータを返す
app.get("/todos", (req: Request, res: Response) => {
  res.status(200).json(todos);
});

// 201 Created - 新しいリソースを作成
app.post("/todos", (req: Request, res: Response) => {
  const newTodo: Todo = { id: 2, title: req.body.title, completed: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// 400 Bad Request - クライアントの入力が不正
app.post("/todos-strict", (req: Request, res: Response) => {
  if (!req.body.title) {
    res.status(400).json({ error: "title は必須です" });
    return;
  }
  res.status(201).json({ id: 3, title: req.body.title, completed: false });
});

// 404 Not Found - リソースが見つからない
app.get("/todos/:id", (req: Request, res: Response) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) {
    res.status(404).json({ error: "TODOが見つかりません" });
    return;
  }
  res.json(todo);
});

// 500 Internal Server Error - サーバー側の問題（通常はエラーハンドリングミドルウェアで処理）
```

### ルーターの分割（express.Router）

APIが大きくなったら、ルートをファイルやモジュールに分割できます。

```typescript
import express, { Request, Response, Router } from "express";

const app = express();
app.use(express.json());

// ルーターを作成
const todoRouter: Router = express.Router();

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const todos: Todo[] = [];
let nextId = 1;

// ルーターにルートを定義（パスは /todos からの相対パス）
todoRouter.get("/", (req: Request, res: Response) => {
  res.json(todos);
});

todoRouter.get("/:id", (req: Request, res: Response) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) {
    res.status(404).json({ error: "TODOが見つかりません" });
    return;
  }
  res.json(todo);
});

todoRouter.post("/", (req: Request, res: Response) => {
  const newTodo: Todo = {
    id: nextId++,
    title: req.body.title,
    completed: false,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

todoRouter.delete("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) {
    res.status(404).json({ error: "TODOが見つかりません" });
    return;
  }
  const deleted = todos.splice(index, 1)[0];
  res.json(deleted);
});

// ルーターを /todos パスにマウント
app.use("/todos", todoRouter);

app.listen(3000, () => {
  console.log("サーバー起動: http://localhost:3000");
});
```

この方法を使うと、`todoRouter` を別ファイルに分離してインポートすることもできます。

---

## 演習パート

### 演習: TODO APIの拡張

Day27で作ったTODO APIを拡張しましょう。以下の機能を追加します。

**ファイル:** `exercises/exercise1.ts`

**追加する機能：**
1. **バリデーションミドルウェア** - POST /todos で `title` が空でないことをチェック
2. **エラーハンドリングミドルウェア** - 予期しないエラーをキャッチして500を返す
3. **DELETE /todos/:id** - 指定IDのTODOを削除する
4. **リクエストログミドルウェア** - すべてのリクエストのメソッドとパスをログ出力

**実行方法：**
```bash
npx tsx exercises/exercise1.ts
```

**テスト方法（別ターミナルで）：**
```bash
# TODOを追加（正常）
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "TypeScriptを学ぶ"}'

# TODOを追加（バリデーションエラー）
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": ""}'

# TODO一覧を取得
curl http://localhost:3000/todos

# TODOを削除
curl -X DELETE http://localhost:3000/todos/1

# 存在しないTODOを削除
curl -X DELETE http://localhost:3000/todos/99
```

**ヒント1：**
バリデーションミドルウェアは `(req, res, next)` の3引数で、条件を満たさない場合は `res.status(400).json(...)` を返し、OKなら `next()` を呼びます。

**ヒント2：**
エラーハンドリングミドルウェアは `(err, req, res, next)` の4引数です。`app.use()` の最後に登録します。

**ヒント3：**
DELETEでは `findIndex()` で位置を見つけ、`splice()` で配列から削除します。見つからない場合は404を返しましょう。

---

## クイズ

### Q1: エラーハンドリングミドルウェアが通常のミドルウェアと異なる点は？

- A) `app.use()` の代わりに `app.error()` で登録する
- B) 引数が4つ（err, req, res, next）ある
- C) 戻り値が boolean である
- D) async/await が必須である

<details>
<summary>答え</summary>
B) 引数が4つ（err, req, res, next）ある

Expressはミドルウェアの引数の数で通常のミドルウェア（3つ）とエラーハンドリング用（4つ）を区別します。そのため、使わないとしても `next` 引数を省略してはいけません。
</details>

### Q2: ミドルウェアで `next()` を呼ばないとどうなる？

- A) 自動的に次のミドルウェアに進む
- B) エラーが発生する
- C) リクエストがそこで止まり、レスポンスが返らない（タイムアウトする）
- D) レスポンスが自動的に200で返される

<details>
<summary>答え</summary>
C) リクエストがそこで止まり、レスポンスが返らない（タイムアウトする）

`next()` も `res.send()`/`res.json()` も呼ばないと、リクエストはどこにも進まず、クライアントはタイムアウトするまで待ち続けます。レスポンスを返すか、next() で次に進めるか、どちらかを必ず行いましょう。
</details>

### Q3: DELETEリクエストで対象のリソースが存在しない場合、返すべきステータスコードは？

- A) 200 OK
- B) 204 No Content
- C) 400 Bad Request
- D) 404 Not Found

<details>
<summary>答え</summary>
D) 404 Not Found

削除対象のリソースが存在しない場合は `404 Not Found` を返すのが適切です。`400 Bad Request` はリクエスト自体の形式が不正な場合に使います。
</details>

---

## まとめ

### 今日学んだこと
- ミドルウェアはリクエストとレスポンスの間に挟まる処理で、`next()` で次に進める
- バリデーションミドルウェアで入力データのチェックができる
- エラーハンドリングミドルウェアは引数が4つ（err, req, res, next）で、最後に登録する
- ステータスコード（200/201/400/404/500）を適切に使い分ける
- `express.Router()` でルートを分割・整理できる
- DELETEエンドポイントでリソースの削除を実装できる

### 次回予告
**Day 29: フロントエンド概論** では、ブラウザ側のTypeScript、つまりDOM操作の基本を学びます。`document.getElementById()`、イベントリスナー、そしてReactやVueなどのフレームワークの概要を紹介します。
