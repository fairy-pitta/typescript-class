---
day: 13
title: "モジュール"
prev: day12-destructuring-spread
next: day14-async
estimated_minutes: 10
prerequisites: "関数（Day 5）、export/import の概念は初めて"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、ES Modules（export/import）を使ったファイル分割を学ぶ。

## 教え方の流れ
1. なぜファイル分割が必要かを説明する（コードが大きくなると管理が難しくなる）
2. 名前付きエクスポート/インポートから始める（最も基本的）
3. デフォルトエクスポート/インポートを紹介する
4. 両方の使い分けを説明する
5. 演習で実際に2つのファイルを作って import/export する

## 重点ポイント
- package.json に `"type": "module"` が設定済みなので ES Modules が使える
- 名前付き vs デフォルトの違いを明確に
- ファイルパスの `.js` 拡張子を忘れないように

## つまずきやすいポイントへの対処法
- 「import 時に .js 拡張子が必要」→ Node.js の ES Modules では拡張子必須
- 「名前付きとデフォルトの構文の違い」→ {} の有無で区別
- 「循環参照」→ 初心者のうちは避けるよう指導

---

# 理解パート

## 1. なぜモジュールが必要？

プログラムが大きくなると、1つのファイルにすべてのコードを書くのは大変です。

**モジュール**を使うと：
- コードをファイルごとに分割できる
- 各ファイルの役割が明確になる
- コードの再利用がしやすくなる
- チーム開発でファイルごとに担当を分けられる

```
// ファイル分割のイメージ
project/
├── main.js          ← メインのファイル
├── math.js          ← 計算関連の関数
├── utils.js         ← ユーティリティ関数
└── package.json     ← "type": "module" が必要
```

## 2. ES Modules の準備

Node.js で ES Modules を使うには、`package.json` に `"type": "module"` を設定します。

```json
{
  "type": "module"
}
```

> このプロジェクトではすでに設定済みなので、そのまま `import` / `export` が使えます。

---

## 3. 名前付きエクスポート（Named Export）

関数や変数を **名前付き** でエクスポートします。1つのファイルから複数エクスポートできます。

### エクスポート側（math.js）

```javascript
// 方法1: 宣言時にエクスポート
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export const PI = 3.14159;
```

```javascript
// 方法2: まとめてエクスポート
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

const PI = 3.14159;

export { add, subtract, PI };
```

### インポート側（main.js）

```javascript
// 名前付きインポート: {} で囲む
import { add, subtract, PI } from "./math.js";

console.log(add(3, 5));      // 8
console.log(subtract(10, 3)); // 7
console.log(PI);              // 3.14159
```

**重要**: ファイルパスには `.js` 拡張子が必要です。

### 必要なものだけインポート

```javascript
// add だけ使いたい場合
import { add } from "./math.js";

console.log(add(3, 5)); // 8
```

### リネーム（別名をつける）

```javascript
// as を使って別名をつける
import { add as plus, subtract as minus } from "./math.js";

console.log(plus(3, 5));   // 8
console.log(minus(10, 3)); // 7
```

---

## 4. デフォルトエクスポート（Default Export）

1つのファイルに**1つだけ**デフォルトエクスポートを設定できます。

### エクスポート側（greeting.js）

```javascript
// デフォルトエクスポート
export default function greet(name) {
  return `こんにちは、${name}さん！`;
}
```

### インポート側（main.js）

```javascript
// デフォルトインポート: {} 不要、好きな名前でインポートできる
import greet from "./greeting.js";
// import hello from "./greeting.js";  // 別の名前でもOK

console.log(greet("田中")); // "こんにちは、田中さん！"
```

### 名前付きとデフォルトの混在

```javascript
// calculator.js
export default function calculate(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    default: return NaN;
  }
}

export const VERSION = "1.0.0";
export const AUTHOR = "開発チーム";
```

```javascript
// main.js - 両方インポート
import calculate, { VERSION, AUTHOR } from "./calculator.js";

console.log(calculate(3, 5, "+")); // 8
console.log(VERSION);              // "1.0.0"
```

---

## 5. 名前付き vs デフォルト：使い分け

| 特徴 | 名前付きエクスポート | デフォルトエクスポート |
|------|---------------------|---------------------|
| 数 | 複数OK | 1ファイルに1つだけ |
| インポート構文 | `{ name }` | 名前自由 |
| 主な用途 | ユーティリティ関数、定数 | ファイルのメイン機能 |

```javascript
// utils.js - ユーティリティは名前付き
export function formatDate(date) { /* ... */ }
export function formatPrice(price) { /* ... */ }
export function capitalize(str) { /* ... */ }

// UserService.js - メイン機能はデフォルト
export default class UserService {
  // ...
}
```

---

## 6. すべてをまとめてインポート

```javascript
// * で全部インポートして名前空間をつける
import * as math from "./math.js";

console.log(math.add(3, 5));      // 8
console.log(math.subtract(10, 3)); // 7
console.log(math.PI);              // 3.14159
```

---

## 7. 実際のファイル構成例

```
my-app/
├── package.json       ← "type": "module"
├── main.js            ← エントリポイント
├── utils/
│   ├── math.js        ← 計算関数
│   ├── string.js      ← 文字列操作関数
│   └── date.js        ← 日付操作関数
└── services/
    └── userService.js ← ユーザー関連のサービス
```

```javascript
// main.js
import { add, multiply } from "./utils/math.js";
import { capitalize } from "./utils/string.js";
import userService from "./services/userService.js";
```

---

## 8. よくある間違い

### 拡張子の省略

```javascript
// NG: Node.js の ES Modules では拡張子が必要
import { add } from "./math";

// OK: .js をつける
import { add } from "./math.js";
```

### {} の付け忘れ・つけすぎ

```javascript
// 名前付きエクスポートの場合: {} が必要
import { add } from "./math.js";      // OK
import add from "./math.js";          // NG（デフォルトとして扱われる）

// デフォルトエクスポートの場合: {} 不要
import greet from "./greeting.js";    // OK
import { greet } from "./greeting.js"; // NG（名前付きとして探す）
```

---

# 演習パート

## 演習: 計算機モジュールを作る

2つのファイルを使って、モジュールの import/export を練習しましょう。

1. **utils.js**: 計算関数とユーティリティ関数をエクスポートする
2. **exercise1.js**: utils.js からインポートして使う

### やること
- `utils.js` に計算関数（add, subtract, multiply, divide）を名前付きエクスポートで作る
- `utils.js` に税込計算関数をデフォルトエクスポートで作る
- `exercise1.js` から import して、計算結果を表示する

### ファイルパス
- 演習（メイン）: `exercises/exercise1.js`
- 演習（ユーティリティ）: `exercises/utils.js`
- 解答（メイン）: `exercises/answer1.js`
- 解答（ユーティリティ）: `exercises/answer-utils.js`

### 実行方法
```bash
node exercises/exercise1.js
```

### ヒント

<details>
<summary>ヒント1: 名前付きエクスポートの書き方</summary>

```javascript
export function add(a, b) {
  return a + b;
}
```

または

```javascript
function add(a, b) {
  return a + b;
}
export { add };
```

</details>

<details>
<summary>ヒント2: デフォルトエクスポート</summary>

```javascript
export default function calculateTax(price) {
  return price * 1.1;
}
```

</details>

<details>
<summary>ヒント3: インポートの書き方</summary>

```javascript
// デフォルトと名前付きを同時にインポート
import calculateTax, { add, subtract } from "./utils.js";
```

</details>

---

# クイズ

## Q1: 名前付きエクスポートのインポートで正しい構文は？

A) `import add from "./math.js";`
B) `import { add } from "./math.js";`
C) `import * from "./math.js";`
D) `import [add] from "./math.js";`

<details>
<summary>答え</summary>

**B) `import { add } from "./math.js";`**

名前付きエクスポートは `{}` で囲んでインポートします。
A はデフォルトインポートの構文です。

</details>

## Q2: デフォルトエクスポートについて正しいものは？

A) 1つのファイルに複数のデフォルトエクスポートができる
B) インポート時に {} が必要
C) インポート時に好きな名前をつけられる
D) 変数はデフォルトエクスポートできない

<details>
<summary>答え</summary>

**C) インポート時に好きな名前をつけられる**

デフォルトエクスポートは1ファイルに1つだけで、インポート時は `{}` 不要です。
好きな名前をつけてインポートできるのがデフォルトの特徴です。

</details>

## Q3: Node.js の ES Modules で、次のうち正しいインポートは？

A) `import { add } from "./math";`
B) `import { add } from "./math.js";`
C) `import { add } from "math.js";`
D) `require("./math.js");`

<details>
<summary>答え</summary>

**B) `import { add } from "./math.js";`**

Node.js の ES Modules では `.js` 拡張子が必要です。
また `./` で相対パスを示す必要があります。
D は CommonJS の構文で、ES Modules では使いません。

</details>

---

# まとめ

## 今日学んだこと
- **モジュール**: コードをファイルに分割して管理する仕組み
- **名前付きエクスポート**: `export function add() {}` で複数エクスポート可能
- **デフォルトエクスポート**: `export default` で1ファイルに1つだけ
- **名前付きインポート**: `import { add } from "./file.js"` で {} が必要
- **デフォルトインポート**: `import myFunc from "./file.js"` で好きな名前OK
- **リネーム**: `import { add as plus }` で別名をつけられる
- **全インポート**: `import * as math` で名前空間として全部インポート

## 次回予告
Day 14 では**非同期処理**を学びます。setTimeout、Promise、async/await を使って、時間のかかる処理を扱う方法を身につけましょう。
