---
day: 2
title: "データ型"
prev: "day01-variables"
next: "day03-operators-conditions"
estimated_minutes: 45
prerequisites: ["day01-variables"]
---

# Day 2: データ型

<!-- CLAUDE_INSTRUCTIONS
このレッスンを教える際の指針：
1. 「型」は「データの種類」と言い換えて説明する
2. 各型について「何に使うか」という実用例を交えて教える
3. typeof の結果を予想させてから実行させる（驚きを与えて記憶に残す）
4. null と undefined の違いは「意図的な空」と「まだ何もない」で区別させる
5. 型変換のトラップ（"5" + 3 = "53" など）は実際にコードを動かして体験させる
6. 暗黙の型変換は「JavaScriptが勝手にやること」として注意を促す
7. typeof null === "object" は歴史的バグであることを補足する
-->

## 理解パート

### JavaScriptの基本データ型

JavaScriptには主に以下のデータ型があります。

| 型 | 説明 | 例 |
|---|---|---|
| `string` | 文字列 | `"こんにちは"`, `'Hello'` |
| `number` | 数値（整数・小数） | `42`, `3.14`, `-10` |
| `boolean` | 真偽値（はい/いいえ） | `true`, `false` |
| `undefined` | 未定義（まだ値がない） | `undefined` |
| `null` | 空（意図的に「なし」） | `null` |

### string（文字列）

テキストデータを表す型です。

```javascript
const greeting = "こんにちは";
const name = 'JavaScript';
const message = `${greeting}、${name}！`; // テンプレートリテラル

console.log(greeting); // こんにちは
console.log(typeof greeting); // "string"
```

### number（数値）

整数も小数も同じ `number` 型です。

```javascript
const integer = 42;       // 整数
const decimal = 3.14;     // 小数
const negative = -10;     // 負の数

console.log(typeof integer); // "number"
console.log(typeof decimal); // "number"

// 特殊な数値
console.log(typeof NaN);       // "number"（数値ではないのにnumber！）
console.log(typeof Infinity);  // "number"
```

> `NaN` は "Not a Number"（数値ではない）を意味しますが、型としては `number` です。ややこしいですが覚えておきましょう。

### boolean（真偽値）

`true`（真）と `false`（偽）の2つだけの型です。条件分岐で活躍します。

```javascript
const isStudent = true;
const isAdult = false;

console.log(typeof isStudent); // "boolean"

// 比較の結果も boolean になる
const result = 10 > 5;
console.log(result);        // true
console.log(typeof result); // "boolean"
```

### undefined と null

この2つは似ていますが、意味が異なります。

```javascript
// undefined: 値がまだ設定されていない
let score;
console.log(score);        // undefined
console.log(typeof score); // "undefined"

// null: 意図的に「値がない」ことを示す
let selectedItem = null;
console.log(selectedItem);        // null
console.log(typeof selectedItem); // "object" ← 注意！バグ的な仕様
```

**違いのイメージ：**
- `undefined` = 「まだ決まっていない」（空き部屋に誰もいない）
- `null` = 「意図的に空にした」（部屋を空室に設定した）

### typeof で型を調べる

`typeof` 演算子を使うと、値の型を文字列で返してくれます。

```javascript
console.log(typeof "Hello");    // "string"
console.log(typeof 42);         // "number"
console.log(typeof true);       // "boolean"
console.log(typeof undefined);  // "undefined"
console.log(typeof null);       // "object" ← 歴史的な理由でこうなっている
```

### 型変換に注意！

JavaScriptは自動的に型を変換することがあります（暗黙の型変換）。

```javascript
// 文字列 + 数値 → 文字列に変換される
console.log("5" + 3);     // "53"（文字列結合）
console.log("5" - 3);     // 2（引き算は数値に変換される）
console.log("5" * 2);     // 10（掛け算も数値に変換される）

// 明示的な型変換
console.log(Number("42"));    // 42（文字列→数値）
console.log(String(42));      // "42"（数値→文字列）
console.log(Boolean(0));      // false（0はfalse）
console.log(Boolean("hello"));// true（空でない文字列はtrue）
```

### Falsy（偽と判定される）値

以下の値は `boolean` に変換すると `false` になります。

```javascript
// これらはすべて falsy（偽）
console.log(Boolean(0));         // false
console.log(Boolean(""));        // false（空文字列）
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false
console.log(Boolean(false));     // false

// それ以外はすべて truthy（真）
console.log(Boolean(1));         // true
console.log(Boolean("hello"));   // true
console.log(Boolean([]));        // true（空配列もtrue！）
```

---

## 演習パート

### 演習1: データ型を調べよう

さまざまな型の変数を作り、`typeof` で型を確認するプログラムを作りましょう。

**ファイル:** `exercises/exercise1.js`

**やること：**
1. 各データ型（string, number, boolean, null, undefined）の変数を作る
2. `typeof` を使って型を調べて表示する
3. 型変換の実験をする（文字列 + 数値、Number()、Boolean() など）

**ヒント：**
- `typeof 値` で型名が文字列として返ってくる
- `typeof null` の結果に注意！
- `Number("abc")` は何になるか試してみよう

**実行方法：**
```bash
node exercises/exercise1.js
```

---

## クイズ

### Q1: `typeof null` の結果は何か？

- A) "null"
- B) "undefined"
- C) "object"
- D) "boolean"

<details>
<summary>答え</summary>
C) "object"

これはJavaScriptの歴史的なバグです。`null` は本来独自の型を持つべきですが、初期の実装の問題で `"object"` と返されます。
</details>

### Q2: 次のコードの出力は何か？

```javascript
console.log(typeof NaN);
```

- A) "NaN"
- B) "undefined"
- C) "string"
- D) "number"

<details>
<summary>答え</summary>
D) "number"

`NaN`（Not a Number）は名前の通り「数値ではない」を意味しますが、型としては `number` に分類されます。紛らわしいですが仕様です。
</details>

### Q3: 次のコードの出力は何か？

```javascript
console.log("10" - 5);
```

- A) "105"
- B) "5"
- C) 5
- D) NaN

<details>
<summary>答え</summary>
C) 5

`-`（引き算）は数値演算なので、文字列の `"10"` が自動的に数値 `10` に変換されて計算されます。`+` は文字列結合にもなりますが、`-` は数値演算のみです。
</details>

---

## まとめ

### 今日学んだこと
- JavaScriptの基本データ型: `string`, `number`, `boolean`, `null`, `undefined`
- `typeof` 演算子で値の型を調べる方法
- `typeof null` が `"object"` を返す特殊なケース
- 暗黙の型変換の罠（`"5" + 3` → `"53"`）
- `Number()`, `String()`, `Boolean()` による明示的な型変換
- Falsy 値（`0`, `""`, `null`, `undefined`, `NaN`, `false`）

### 次回予告
**Day 3: 演算子と条件分岐** では、計算に使う演算子（`+`, `-`, `*`, `/`）と、条件で処理を分ける `if/else` 文について学びます。
