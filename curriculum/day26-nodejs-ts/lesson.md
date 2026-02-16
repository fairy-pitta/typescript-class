---
day: 26
title: "Node.jsとTypeScript"
prev: "day25-enum-utility-types"
next: "day27-express-ts-1"
estimated_minutes: 10
prerequisites: "TypeScriptの基本文法、モジュール（Day13）、非同期処理（Day14）"
---

# Day 26: Node.jsとTypeScript

<!-- CLAUDE_INSTRUCTIONS
このレッスンを教える際の指針：

1. 対話の流れ
   - まず「ブラウザの外でJavaScript/TypeScriptを動かす」という概念を確認する
   - Node.jsが提供する組み込みモジュール（fs, path, process）を順番に紹介する
   - 最後にCLIツールとして実践的なプログラムを作らせる

2. 重点ポイント
   - @types/node をインストールすることでNode.js APIの型が使えるようになることを強調
   - fs.readFileSync/writeFileSyncの同期版から始め、理解してから非同期版に触れる
   - process.argv の配列構造（[0]=node, [1]=スクリプトパス, [2以降]=引数）を図解的に説明
   - エンコーディング（'utf-8'）の指定を忘れるとBufferが返ることを注意

3. つまずきやすいポイントへの対処法
   - 「@types/node が見つからない」→ npm install --save-dev @types/node を実行
   - 「ファイルが見つからない」→ 相対パスと絶対パスの違い、process.cwd()で確認
   - 「Buffer って何？」→ readFileSyncで encoding を指定しないと返るバイナリデータだと簡潔に説明
   - process.argv の添字がずれる→ 実際にconsole.logで中身を表示させて確認

4. npx tsx で実行できることを前提とする。ts-nodeではなくtsxを使う
-->

## 理解パート

### Node.jsとは？

これまでTypeScriptのコードを `npx tsx ファイル名.ts` で実行してきましたが、これは実はNode.jsという環境の上で動いています。

**Node.js** は、ブラウザの外でJavaScript（およびTypeScript）を実行できる環境です。Node.jsを使うと、以下のようなことができます：

- ファイルの読み書き
- Webサーバーの構築
- コマンドラインツールの作成
- データベースへの接続

### @types/node で型を使う

TypeScriptでNode.jsのAPIを型安全に使うには、型定義パッケージをインストールします：

```bash
npm install --save-dev @types/node
```

これにより、`fs`、`path`、`process` などのNode.js組み込みモジュールの型情報が使えるようになります。

### process - プロセス情報

`process` オブジェクトは、現在のNode.jsプロセスに関する情報を提供します。

```typescript
// Node.jsのバージョン
console.log(process.version); // v20.x.x

// 現在の作業ディレクトリ
console.log(process.cwd()); // /Users/.../my-project

// 環境変数
console.log(process.env.HOME); // ホームディレクトリ

// プロセスを終了する
// process.exit(0); // 正常終了
// process.exit(1); // エラー終了
```

### process.argv - コマンドライン引数

コマンドラインからスクリプトに引数を渡すことができます。

```typescript
// argv-demo.ts
console.log(process.argv);
```

```bash
npx tsx argv-demo.ts hello world 42
```

出力：
```
[
  '/path/to/node',       // process.argv[0]: Node.jsの実行パス
  '/path/to/argv-demo.ts', // process.argv[1]: スクリプトのパス
  'hello',                // process.argv[2]: 最初の引数
  'world',                // process.argv[3]: 2番目の引数
  '42'                    // process.argv[4]: 3番目の引数（文字列）
]
```

**重要：** ユーザーが渡した引数は `process.argv[2]` から始まります。

```typescript
// greet.ts
const name = process.argv[2];

if (!name) {
  console.error("使い方: npx tsx greet.ts <名前>");
  process.exit(1);
}

console.log(`こんにちは、${name}さん！`);
```

### path - パス操作

`path` モジュールは、ファイルパスの操作を安全に行うためのユーティリティです。

```typescript
import path from "path";

// パスの結合（OSに応じた区切り文字を自動で使う）
const filePath = path.join("/Users", "documents", "file.txt");
console.log(filePath); // /Users/documents/file.txt

// ファイル名だけ取得
console.log(path.basename("/Users/docs/report.txt")); // report.txt

// 拡張子を取得
console.log(path.extname("report.txt")); // .txt

// ディレクトリ部分を取得
console.log(path.dirname("/Users/docs/report.txt")); // /Users/docs

// 絶対パスに変換
console.log(path.resolve("./data", "file.txt")); // /full/path/to/data/file.txt
```

### fs - ファイル操作

`fs`（File System）モジュールは、ファイルの読み書きを行います。

#### ファイルの読み込み（同期版）

```typescript
import fs from "fs";

// テキストファイルを読み込む
// encoding を指定しないと Buffer（バイナリデータ）が返るので注意！
const content: string = fs.readFileSync("sample.txt", "utf-8");
console.log(content);
```

#### ファイルの書き込み（同期版）

```typescript
import fs from "fs";

// ファイルに書き込む（ファイルがなければ新規作成、あれば上書き）
fs.writeFileSync("output.txt", "こんにちは、Node.js！", "utf-8");
console.log("ファイルに書き込みました");

// 既存ファイルに追記する
fs.appendFileSync("output.txt", "\n追加の行です", "utf-8");
```

#### ファイルの存在チェック

```typescript
import fs from "fs";

if (fs.existsSync("config.json")) {
  const config = fs.readFileSync("config.json", "utf-8");
  console.log("設定ファイルを読み込みました");
} else {
  console.log("設定ファイルが見つかりません");
}
```

#### ディレクトリの操作

```typescript
import fs from "fs";

// ディレクトリの内容を一覧する
const files: string[] = fs.readdirSync(".");
console.log("現在のディレクトリの内容:", files);

// ディレクトリを作成する（recursive: true で深い階層もOK）
if (!fs.existsSync("output")) {
  fs.mkdirSync("output", { recursive: true });
}
```

### 実践例：簡単なCLIツール

これまで学んだことを組み合わせて、ファイル情報を表示するCLIツールを作ってみましょう。

```typescript
import fs from "fs";
import path from "path";

// コマンドライン引数からファイルパスを取得
const targetPath = process.argv[2];

if (!targetPath) {
  console.error("使い方: npx tsx fileinfo.ts <ファイルパス>");
  process.exit(1);
}

// ファイルの存在チェック
if (!fs.existsSync(targetPath)) {
  console.error(`エラー: ファイル '${targetPath}' が見つかりません`);
  process.exit(1);
}

// ファイルの情報を取得
const stats = fs.statSync(targetPath);
const content = fs.readFileSync(targetPath, "utf-8");

console.log("=== ファイル情報 ===");
console.log(`ファイル名: ${path.basename(targetPath)}`);
console.log(`パス: ${path.resolve(targetPath)}`);
console.log(`サイズ: ${stats.size} バイト`);
console.log(`文字数: ${content.length}`);
console.log(`行数: ${content.split("\n").length}`);
console.log(`最終更新: ${stats.mtime.toLocaleString("ja-JP")}`);
```

---

## 演習パート

### 演習: ファイル行数・文字数カウントCLIツール

コマンドライン引数でファイル名を受け取り、そのファイルの行数と文字数をカウントするCLIツールを作りましょう。

**ファイル:** `exercises/exercise1.ts`
**テスト用ファイル:** `exercises/sample.txt`

**要件：**
1. コマンドライン引数でファイルパスを受け取る
2. 引数がない場合はエラーメッセージと使い方を表示して終了
3. ファイルが存在しない場合はエラーメッセージを表示して終了
4. ファイルの以下の情報を表示する：
   - ファイル名
   - 行数
   - 文字数（空白・改行を含む）
   - 文字数（空白・改行を除く）
   - 空行の数

**実行方法：**
```bash
npx tsx exercises/exercise1.ts exercises/sample.txt
```

**期待される出力例：**
```
=== ファイル解析結果 ===
ファイル名: sample.txt
行数: 8
文字数（空白・改行含む）: 150
文字数（空白・改行除く）: 120
空行数: 2
```

**ヒント1：**
`process.argv[2]` でファイルパスを取得できます。`fs.existsSync()` でファイルの存在を確認しましょう。

**ヒント2：**
ファイルの内容を文字列として読み込んだら、`.split("\n")` で行の配列にできます。空行は `line === ""` または `line.trim() === ""` で判定できます。

**ヒント3：**
空白・改行を除いた文字数は、`.replace(/\s/g, "")` で空白文字を除去してから `.length` を取ります。

---

## クイズ

### Q1: `process.argv` の添字2に入るものは何ですか？

- A) Node.jsの実行パス
- B) スクリプトのファイルパス
- C) ユーザーが渡した最初の引数
- D) undefined

<details>
<summary>答え</summary>
C) ユーザーが渡した最初の引数

`process.argv[0]` がNode.jsの実行パス、`process.argv[1]` がスクリプトのパス、`process.argv[2]` 以降がユーザーの引数です。
</details>

### Q2: `fs.readFileSync("file.txt")` のようにエンコーディングを指定しないとどうなる？

- A) エラーが発生する
- B) 空文字列が返る
- C) Buffer（バイナリデータ）が返る
- D) 自動的にUTF-8として読み込まれる

<details>
<summary>答え</summary>
C) Buffer（バイナリデータ）が返る

文字列として読み込みたい場合は `fs.readFileSync("file.txt", "utf-8")` のようにエンコーディングを指定する必要があります。
</details>

### Q3: ファイルパスを安全に結合する方法として正しいのはどれ？

- A) `"/Users" + "/" + "docs" + "/" + "file.txt"`
- B) `path.join("/Users", "docs", "file.txt")`
- C) `["/Users", "docs", "file.txt"].join("/")`
- D) どれも同じ結果になる

<details>
<summary>答え</summary>
B) `path.join("/Users", "docs", "file.txt")`

`path.join()` はOSに応じたパス区切り文字を使い、余分なスラッシュの正規化なども行ってくれるため、最も安全です。A)やC)はWindows環境で問題が起きる可能性があります。
</details>

---

## まとめ

### 今日学んだこと
- Node.jsはブラウザの外でTypeScript/JavaScriptを実行できる環境
- `@types/node` をインストールするとNode.js APIの型が使える
- `process.argv` でコマンドライン引数を受け取れる
- `fs` モジュールでファイルの読み書きができる（`readFileSync`/`writeFileSync`）
- `path` モジュールでファイルパスを安全に操作できる
- これらを組み合わせてCLIツールが作れる

### 次回予告
**Day 27: Express + TypeScript (1)** では、Node.jsのWebサーバーフレームワーク「Express」を使って、REST APIを作る方法を学びます。GET/POSTリクエストの処理や、JSONデータの返却方法を学びましょう。
