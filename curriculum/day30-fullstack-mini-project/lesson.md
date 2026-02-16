---
day: 30
title: "フルスタックミニプロジェクト"
prev: "day29-frontend"
next: null
estimated_minutes: 10
prerequisites: "30日間の全カリキュラム（特にDay26-29のNode.js, Express, フロントエンド）"
---

# Day 30: フルスタックミニプロジェクト

<!-- CLAUDE_INSTRUCTIONS
このレッスンを教える際の指針：

1. 対話の流れ
   - 最終日であることを祝福し、30日間の学習を称える
   - 「30日間お疲れ様でした！最終日は集大成として、これまで学んだすべてを使ってフルスタックアプリを作ります」と伝える
   - サーバーサイド（Express）、共有型定義、フロントエンド（HTML+fetch）の3つに分けて進める
   - 最後に今後の学習の道筋を示す

2. 重点ポイント
   - 型定義を共有する（types.ts）ことの重要性を強調。サーバーとクライアントで同じ型を使う
   - Express の static ミドルウェアで HTML を配信する方法
   - fetch API でサーバーと通信する方法
   - CRUD（Create, Read, Update, Delete）操作の完全な実装

3. つまずきやすいポイントへの対処法
   - 「CORS エラーが出る」→ 今回は同一オリジン（static配信）なので出ないはず。出た場合はcorsパッケージを紹介
   - 「fetch のレスポンスの扱い方」→ res.json() が Promise を返すことを再確認
   - 「HTMLが更新されない」→ ブラウザキャッシュをクリア（Ctrl+Shift+R）
   - 型定義ファイルがうまくインポートできない場合のトラブルシューティング

4. 30日間の振り返りメッセージ
   必ず以下の内容を含めること：
   - 「30日間のTypeScript学習、お疲れ様でした！」という祝福メッセージ
   - 学んだ内容の簡単な振り返り（変数から始まりフルスタックアプリまで到達したこと）
   - 今後の学習の道筋として以下を案内：
     * React / Next.js（フロントエンドフレームワーク）
     * NestJS（TypeScriptベースのバックエンドフレームワーク）
     * Prisma（TypeScript用のORM、データベース操作）
     * テスト（Jest, Vitest）
     * TypeScriptの高度な型（Conditional Types, Template Literal Types等）
   - 「これからも楽しくTypeScriptを学んでいきましょう！」と締めくくる

5. npx tsx で実行。サーバーは Ctrl+C で停止
-->

## 理解パート

### 30日間の集大成

30日間のTypeScript学習の最終日です。今日はこれまで学んだすべてを組み合わせて、**Express APIサーバー + HTMLクライアント**のフルスタックTODOアプリを完成させます。

構成は以下の3つのファイルです：

```
exercises/
  ├── answer-types.ts         # 共有型定義
  ├── answer-server.ts        # Express APIサーバー
  └── answer-index.html       # フロントエンド（HTML + JavaScript）
```

### 共有型定義（types.ts）

サーバーとクライアントで同じデータ構造を使うために、型定義を別ファイルにまとめます。これが TypeScript の大きな強みです。

```typescript
// types.ts

// TODOアイテムの型
export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

// TODO作成時のリクエストボディ
export interface CreateTodoRequest {
  title: string;
}

// TODO更新時のリクエストボディ
export interface UpdateTodoRequest {
  title?: string;
  completed?: boolean;
}

// APIレスポンスの共通型
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
```

**ポイント：**
- `ApiResponse<T>` はジェネリクス（Day22）を使った柔軟な型
- `UpdateTodoRequest` はオプショナルプロパティで部分更新に対応
- これらの型をサーバー側でインポートして使う

### Express APIサーバー（server.ts）

Express で CRUD 操作を提供する API サーバーを構築します。

```typescript
import express, { Request, Response, NextFunction } from "express";
import path from "path";
import { Todo, CreateTodoRequest, UpdateTodoRequest, ApiResponse } from "./types";

const app = express();
const PORT = 3000;

// ミドルウェア
app.use(express.json());

// 静的ファイルの配信（HTMLをExpressから配信する）
app.use(express.static(path.join(__dirname)));

// データストア（メモリ内）
const todos: Todo[] = [];
let nextId = 1;

// GET /api/todos - 一覧取得
app.get("/api/todos", (req: Request, res: Response) => {
  const response: ApiResponse<Todo[]> = {
    success: true,
    data: todos,
  };
  res.json(response);
});

// POST /api/todos - 新規作成
app.post("/api/todos", (req: Request, res: Response) => {
  const { title }: CreateTodoRequest = req.body;

  if (!title || title.trim() === "") {
    const response: ApiResponse<never> = {
      success: false,
      error: "title は必須です",
    };
    res.status(400).json(response);
    return;
  }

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

// DELETE /api/todos/:id - 削除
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

  const deleted = todos.splice(index, 1)[0];
  const response: ApiResponse<Todo> = {
    success: true,
    data: deleted,
  };
  res.json(response);
});
```

**重要ポイント：**
- `express.static()` で HTMLファイルを配信する → 同一オリジンなのでCORSの問題が起きない
- `ApiResponse<T>` 型でレスポンスの型を統一する
- 型定義ファイルからインポートして型安全性を保つ

### HTMLクライアント（fetch APIでサーバーと通信）

ブラウザ側では `fetch()` を使ってAPIサーバーと通信します。

```html
<script>
  // TODOを取得する関数
  async function fetchTodos() {
    const response = await fetch("/api/todos");
    const result = await response.json();

    if (result.success) {
      renderTodos(result.data);
    }
  }

  // TODOを追加する関数
  async function addTodo(title) {
    const response = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    const result = await response.json();

    if (result.success) {
      fetchTodos(); // 一覧を再取得して表示を更新
    }
  }

  // TODOを削除する関数
  async function deleteTodo(id) {
    const response = await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });
    const result = await response.json();

    if (result.success) {
      fetchTodos(); // 一覧を再取得して表示を更新
    }
  }

  // TODOリストを描画する関数
  function renderTodos(todos) {
    const list = document.getElementById("todo-list");
    list.innerHTML = "";

    todos.forEach(function(todo) {
      const li = document.createElement("li");
      li.textContent = todo.title;
      li.addEventListener("click", function() {
        deleteTodo(todo.id);
      });
      list.appendChild(li);
    });
  }

  // ページ読み込み時にTODOを取得
  fetchTodos();
</script>
```

**fetch API のポイント：**
- `fetch()` は Promise を返す（非同期処理）
- POST リクエストでは `method`、`headers`、`body` を指定する
- `response.json()` でJSONレスポンスをパースする
- データ変更後は一覧を再取得して画面を更新する

### 全体の流れ

```
1. ブラウザで http://localhost:3000 にアクセス
2. Express の express.static() が index.html を配信
3. HTML内の JavaScript が fetch("/api/todos") でAPIを呼ぶ
4. Express が JSON レスポンスを返す
5. JavaScript が DOM を更新して画面に反映
```

---

## 演習パート

### 演習: フルスタックTODOアプリ

3つのファイルを完成させて、フルスタックTODOアプリを作りましょう。

**ファイル：**
- `exercises/exercise-types.ts` - 共有型定義
- `exercises/exercise-server.ts` - Express APIサーバー
- `exercises/exercise-index.html` - フロントエンド

**実行方法：**
```bash
npx tsx exercises/exercise-server.ts
```

ブラウザで `http://localhost:3000` にアクセスしてTODOアプリを操作できます。

**要件：**
1. **types.ts**: Todo, CreateTodoRequest, ApiResponse の型を定義
2. **server.ts**: GET /api/todos、POST /api/todos、DELETE /api/todos/:id を実装。express.static で HTML を配信
3. **index.html**: fetch でAPIを呼び、DOM操作でTODOリストを表示・追加・削除

**ヒント1：**
まず `exercise-types.ts` の型定義を完成させましょう。サーバー側はこの型をインポートします。

**ヒント2：**
`exercise-server.ts` では `express.static(path.join(__dirname))` で、同じディレクトリの HTML ファイルを配信できます。`__dirname` が使えない場合は `import.meta.dirname` または `path.resolve(".")` を試してください。

**ヒント3：**
`exercise-index.html` の JavaScript では、`fetch` の結果は `await response.json()` でパースします。POSTリクエストでは `headers: { "Content-Type": "application/json" }` と `body: JSON.stringify(...)` を忘れずに。

---

## クイズ

### Q1: `express.static()` ミドルウェアの役割は何ですか？

- A) 静的型チェックを行う
- B) 指定ディレクトリのファイルをHTTPで配信する
- C) JSONレスポンスを静的に生成する
- D) 変数を定数（static）にする

<details>
<summary>答え</summary>
B) 指定ディレクトリのファイルをHTTPで配信する

`express.static("public")` のように指定すると、`public` ディレクトリ内のHTML、CSS、JavaScript、画像などのファイルを、そのままHTTPレスポンスとして配信します。
</details>

### Q2: fetch でPOSTリクエストを送る際に必須でないものはどれ？

- A) method: "POST"
- B) headers: { "Content-Type": "application/json" }
- C) body: JSON.stringify(data)
- D) credentials: "include"

<details>
<summary>答え</summary>
D) credentials: "include"

`credentials` はCookieを含めるかどうかの設定で、同一オリジンの場合は不要です。A)のmethod、B)のContent-Typeヘッダー、C)のbodyはJSONデータを送る場合に必要です。
</details>

### Q3: 型定義を別ファイルに分離する最大のメリットは？

- A) ファイルサイズが小さくなる
- B) コンパイルが速くなる
- C) サーバーとクライアントで同じ型を共有でき、整合性が保たれる
- D) TypeScriptのエラーが減る

<details>
<summary>答え</summary>
C) サーバーとクライアントで同じ型を共有でき、整合性が保たれる

型定義を共有することで、APIのリクエスト・レスポンスの形がサーバー側とクライアント側でずれることを防げます。これは TypeScript を使う大きなメリットの一つです。
</details>

---

## まとめ

### 今日学んだこと
- Express の `express.static()` で HTML ファイルを配信する方法
- サーバーとクライアントで型定義を共有する設計パターン
- `ApiResponse<T>` のようなジェネリクスを使った柔軟なレスポンス型
- fetch API でサーバーと通信する方法（GET/POST/DELETE）
- フロントエンド（HTML + JavaScript）とバックエンド（Express）を組み合わせたフルスタック開発

### 30日間の振り返り

30日間のTypeScript学習、お疲れ様でした！

振り返ってみましょう。Day 1 で「変数とは何か」を学ぶところからスタートし、データ型、条件分岐、ループ、関数、配列、オブジェクトとJavaScriptの基礎を固めました。後半ではTypeScriptの型システム（interface、型エイリアス、ジェネリクス、型の絞り込み）を学び、最後にはNode.js + Expressでサーバーを構築し、フロントエンドと組み合わせたフルスタックアプリを完成させました。

これは大きな成長です。プログラミング未経験の状態から、型安全なWebアプリケーションを作れるようになったのですから。

### 今後の学習の道筋

ここから先は、あなたの興味や目標に応じてさまざまな方向に進むことができます：

**フロントエンド開発を深める：**
- **React** - 最も人気のあるUIライブラリ。TypeScriptとの相性が抜群
- **Next.js** - Reactベースのフルスタックフレームワーク。SSRやルーティングが組み込み済み

**バックエンド開発を深める：**
- **NestJS** - TypeScriptネイティブのバックエンドフレームワーク。構造化された開発ができる
- **Prisma** - TypeScript用のORM。データベース操作を型安全に行える

**テストを学ぶ：**
- **Jest** / **Vitest** - ユニットテストフレームワーク。コードの品質を保つ

**TypeScriptをさらに深める：**
- Conditional Types（条件型）
- Template Literal Types（テンプレートリテラル型）
- Mapped Types（マップ型）
- デコレータ

これからも楽しくTypeScriptを学んでいきましょう！
