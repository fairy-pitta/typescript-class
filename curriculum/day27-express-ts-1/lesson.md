---
day: 27
title: "Express + TypeScript (1)"
prev: "day26-nodejs-ts"
next: "day28-express-ts-2"
estimated_minutes: 10
prerequisites: "Node.jsとTypeScript（Day26）、オブジェクト型（Day19）、非同期処理（Day14）"
---

# Day 27: Express + TypeScript (1)

<!-- CLAUDE_INSTRUCTIONS
このレッスンを教える際の指針：

1. 対話の流れ
   - 「Webサーバーとは何か」「APIとは何か」から始めて、なぜExpressを使うのかを説明する
   - まず最小限のサーバーを動かして「localhost:3000にアクセスすると応答が返る」体験をさせる
   - ルーティング（GET/POST）、パスパラメータ、クエリパラメータの順に進める
   - 最後にTODO APIの実装で総合的に練習する

2. 重点ポイント
   - ExpressのRequest/Responseオブジェクトの型（express.Request, express.Response）を明示する
   - res.json() でJSONレスポンスを返す方法
   - app.use(express.json()) でリクエストボディのパースが必要なことを強調
   - パスパラメータ（:id）とクエリパラメータ（?key=value）の違い

3. つまずきやすいポイントへの対処法
   - 「ポートが既に使われている」→ ポート番号を変更する方法を案内
   - 「POSTでbodyがundefined」→ express.json() ミドルウェアの設定忘れ
   - 「req.params.idが文字列」→ Number() での変換を案内
   - 型の設定で混乱した場合→ まず動くコードを書いてから型を付ける順番を提案

4. npx tsx で実行。サーバーは Ctrl+C で停止することを毎回伝える
5. テストには curl コマンドを使う例を紹介する（Postmanやブラウザでも可）
-->

## 理解パート

### Expressとは？

**Express** は、Node.jsで最も人気のあるWebサーバーフレームワークです。HTTPリクエストを受け取り、レスポンスを返すWebサーバーやAPIを簡単に構築できます。

```bash
# Expressと型定義のインストール
npm install express
npm install --save-dev @types/express
```

### 最小限のExpressサーバー

```typescript
import express from "express";

const app = express();
const PORT = 3000;

// GETリクエストに応答するルート
app.get("/", (req: express.Request, res: express.Response) => {
  res.send("こんにちは、Express！");
});

// サーバーを起動
app.listen(PORT, () => {
  console.log(`サーバーが http://localhost:${PORT} で起動しました`);
});
```

```bash
# 実行
npx tsx server.ts

# 別のターミナルで確認
curl http://localhost:3000
# → こんにちは、Express！
```

**Ctrl+C** でサーバーを停止できます。

### JSON レスポンス

APIでは通常、JSON形式でデータを返します。

```typescript
import express, { Request, Response } from "express";

const app = express();

// JSON レスポンスを返す
app.get("/api/hello", (req: Request, res: Response) => {
  res.json({
    message: "こんにちは！",
    timestamp: new Date().toISOString(),
  });
});

app.listen(3000);
```

```bash
curl http://localhost:3000/api/hello
# → {"message":"こんにちは！","timestamp":"2025-01-01T00:00:00.000Z"}
```

### ルーティング - GETリクエスト

ルーティングとは、URLパスに応じて異なる処理を実行する仕組みです。

```typescript
import express, { Request, Response } from "express";

const app = express();

// 異なるパスに異なる処理を割り当てる
app.get("/", (req: Request, res: Response) => {
  res.json({ page: "ホーム" });
});

app.get("/about", (req: Request, res: Response) => {
  res.json({ page: "アバウト" });
});

app.get("/api/users", (req: Request, res: Response) => {
  res.json({
    users: [
      { id: 1, name: "太郎" },
      { id: 2, name: "花子" },
    ],
  });
});

app.listen(3000);
```

### パスパラメータ

URLの一部を変数として受け取れます。`:パラメータ名` で定義します。

```typescript
import express, { Request, Response } from "express";

const app = express();

interface User {
  id: number;
  name: string;
  email: string;
}

const users: User[] = [
  { id: 1, name: "太郎", email: "taro@example.com" },
  { id: 2, name: "花子", email: "hanako@example.com" },
  { id: 3, name: "次郎", email: "jiro@example.com" },
];

// /api/users/1 や /api/users/2 のように、IDで個別のユーザーを取得
app.get("/api/users/:id", (req: Request, res: Response) => {
  // req.params.id は文字列なので、数値に変換
  const userId: number = Number(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: "ユーザーが見つかりません" });
  }
});

app.listen(3000);
```

```bash
curl http://localhost:3000/api/users/1
# → {"id":1,"name":"太郎","email":"taro@example.com"}

curl http://localhost:3000/api/users/99
# → {"error":"ユーザーが見つかりません"}
```

### クエリパラメータ

URLの `?key=value` 部分でフィルタリングや検索条件を渡せます。

```typescript
import express, { Request, Response } from "express";

const app = express();

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

const products: Product[] = [
  { id: 1, name: "りんご", category: "fruit", price: 150 },
  { id: 2, name: "にんじん", category: "vegetable", price: 100 },
  { id: 3, name: "バナナ", category: "fruit", price: 200 },
];

// クエリパラメータで絞り込み
// 例: /api/products?category=fruit
app.get("/api/products", (req: Request, res: Response) => {
  const category = req.query.category as string | undefined;

  let result = products;
  if (category) {
    result = products.filter((p) => p.category === category);
  }

  res.json(result);
});

app.listen(3000);
```

```bash
curl http://localhost:3000/api/products
# → 全商品が返る

curl "http://localhost:3000/api/products?category=fruit"
# → フルーツだけが返る
```

### POSTリクエスト - データの送信

POSTリクエストでクライアントからデータを受け取ります。

```typescript
import express, { Request, Response } from "express";

const app = express();

// JSONリクエストボディをパースするミドルウェア（必須！）
app.use(express.json());

interface Item {
  id: number;
  name: string;
}

const items: Item[] = [];
let nextId = 1;

// POST: 新しいアイテムを追加
app.post("/api/items", (req: Request, res: Response) => {
  const { name } = req.body;

  if (!name) {
    res.status(400).json({ error: "name は必須です" });
    return;
  }

  const newItem: Item = {
    id: nextId++,
    name,
  };

  items.push(newItem);

  // 201 Created ステータスで返す
  res.status(201).json(newItem);
});

// GET: アイテム一覧
app.get("/api/items", (req: Request, res: Response) => {
  res.json(items);
});

app.listen(3000);
```

```bash
# アイテムを追加
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name": "ノートパソコン"}'
# → {"id":1,"name":"ノートパソコン"}

# 一覧を取得
curl http://localhost:3000/api/items
# → [{"id":1,"name":"ノートパソコン"}]
```

**重要ポイント：**
- `app.use(express.json())` がないと、`req.body` が `undefined` になる
- POSTで作成した場合は `201 Created` ステータスを返すのが慣習
- バリデーション（入力チェック）を忘れずに行う

### ステータスコードの基本

| ステータスコード | 意味 | 使う場面 |
|---|---|---|
| 200 | OK | 正常にデータを返すとき |
| 201 | Created | 新しいリソースを作成したとき |
| 400 | Bad Request | クライアントのリクエストが不正なとき |
| 404 | Not Found | リソースが見つからないとき |
| 500 | Internal Server Error | サーバー内部エラーのとき |

---

## 演習パート

### 演習: 簡単なTODO API

Express を使って、以下の3つのエンドポイントを持つTODO APIを作りましょう。

**ファイル:** `exercises/exercise1.ts`

**エンドポイント：**
1. `GET /todos` - TODO一覧を取得
2. `GET /todos/:id` - 指定したIDのTODOを取得
3. `POST /todos` - 新しいTODOを追加

**TODO の型：**
```typescript
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}
```

**実行方法：**
```bash
npx tsx exercises/exercise1.ts
```

**テスト方法（別ターミナルで）：**
```bash
# TODO一覧を取得
curl http://localhost:3000/todos

# TODOを追加
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "TypeScriptを学ぶ"}'

# 特定のTODOを取得
curl http://localhost:3000/todos/1
```

**ヒント1：**
まず `express` をインポートして、`app` を作成し、`app.use(express.json())` を忘れずに設定しましょう。

**ヒント2：**
TODOの配列とID管理用の変数をグローバルに定義します。`find()` で特定のTODOを検索できます。

**ヒント3：**
`req.params.id` は文字列なので `Number()` で数値に変換してから比較します。存在しない場合は `res.status(404).json(...)` を返しましょう。

---

## クイズ

### Q1: `app.use(express.json())` を設定し忘れた場合、POSTリクエストの `req.body` はどうなる？

- A) 空のオブジェクト `{}` が返る
- B) `undefined` になる
- C) エラーが発生する
- D) 文字列としてそのまま入る

<details>
<summary>答え</summary>
B) `undefined` になる

`express.json()` ミドルウェアがないと、リクエストボディのパースが行われないため、`req.body` は `undefined` になります。
</details>

### Q2: `req.params.id` の型は何ですか？

- A) number
- B) string
- C) any
- D) unknown

<details>
<summary>答え</summary>
B) string

URLパスから取得されるパラメータは常に文字列です。数値として使いたい場合は `Number(req.params.id)` のように変換する必要があります。
</details>

### Q3: 新しいリソースの作成に成功した場合に返すべき適切なステータスコードはどれ？

- A) 200 OK
- B) 201 Created
- C) 204 No Content
- D) 301 Moved Permanently

<details>
<summary>答え</summary>
B) 201 Created

RESTful APIの慣習として、リソースの新規作成に成功した場合は `201 Created` を返します。`200 OK` でも動作しますが、`201` の方がより正確です。
</details>

---

## まとめ

### 今日学んだこと
- Expressは Node.js のWebサーバーフレームワークで、APIを簡単に構築できる
- `app.get()` / `app.post()` でルーティングを定義する
- `res.json()` でJSONレスポンスを返す
- `req.params` でパスパラメータ、`req.query` でクエリパラメータを取得する
- `app.use(express.json())` でJSONリクエストボディをパースする
- ステータスコード（200, 201, 400, 404）を適切に使い分ける

### 次回予告
**Day 28: Express + TypeScript (2)** では、ミドルウェアの仕組みを深く学び、バリデーション、エラーハンドリング、ルーターの分割といった実践的なテクニックを学びます。
