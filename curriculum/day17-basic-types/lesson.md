---
day: 17
title: "基本の型"
prev: day16-typescript-intro
next: day18-function-types
estimated_minutes: 10
prerequisites: "Day 16 TypeScriptとは"
---

# CLAUDE_INSTRUCTIONS

このレッスンではTypeScriptの基本的な型を網羅的に教えます。

## 対話の流れ
1. Day 16で学んだ string, number, boolean の復習から始める
2. 配列の型を紹介し、JavaScriptの配列との違いを示す
3. タプル（固定長配列）を教える。「配列とどう違うの？」という疑問に先手で答える
4. any, void, unknown を教え、特にanyの危険性を強調する
5. 実際にデータを扱う演習で理解を深める

## 重点ポイント
- 配列型の2つの書き方（`string[]` と `Array<string>`）を両方見せる
- タプルは「要素ごとに型が違う固定長配列」であることを強調
- `any` は「型チェックをオフにする」ものなので、原則使わない
- `unknown` は `any` より安全な選択肢であることを説明
- `void` は「何も返さない」関数で使う

## つまずきやすいポイント
- 配列型とタプルの違いが分からない → 配列は「同じ型の可変長」、タプルは「異なる型の固定長」
- `any` と `unknown` の違い → `any` はなんでもOK、`unknown` は使う前に型チェックが必要
- `void` と `undefined` の違い → `void` は関数の戻り値型で使い、`undefined` は値として使う

---

# 理解パート

## string, number, boolean（復習）

Day 16で学んだ3つの基本型をおさらいします。

```typescript
let name: string = "田中";       // 文字列
let age: number = 25;            // 数値（整数も小数も同じnumber）
let isActive: boolean = true;    // 真偽値（trueまたはfalse）
```

## 配列型

JavaScriptの配列にも型をつけることができます。書き方は2通りあります。

### 書き方1: 型名[]

```typescript
let fruits: string[] = ["りんご", "バナナ", "みかん"];
let scores: number[] = [85, 92, 78, 95];
let flags: boolean[] = [true, false, true];

// 配列に違う型の要素を追加しようとするとエラー
fruits.push(123);        // エラー！ number は string[] に追加できない
scores.push("百点");     // エラー！ string は number[] に追加できない
```

### 書き方2: Array<型名>（ジェネリクス記法）

```typescript
let fruits: Array<string> = ["りんご", "バナナ", "みかん"];
let scores: Array<number> = [85, 92, 78, 95];
```

どちらの書き方でも意味は同じです。`string[]` の方が短くてよく使われます。

### JavaScriptとの比較

```javascript
// JavaScript - なんでも入れられてしまう
let items = [1, "hello", true, null];
items.push({ name: "test" });  // OK（でも混乱の原因に）
```

```typescript
// TypeScript - 型が統一される
let items: number[] = [1, 2, 3];
items.push("hello");  // エラー！ 型の安全性が保たれる
```

## タプル（Tuple）

タプルは**要素の数と各要素の型が固定された配列**です。

```typescript
// [string, number] → 1番目は文字列、2番目は数値
let person: [string, number] = ["田中", 25];

// 順番が違うとエラー
let person2: [string, number] = [25, "田中"]; // エラー！

// 要素数が違うとエラー
let person3: [string, number] = ["田中", 25, true]; // エラー！
```

### 配列とタプルの違い

```typescript
// 配列: 同じ型の要素がいくつでも入る
let names: string[] = ["田中", "佐藤", "鈴木", "高橋"];

// タプル: 要素の型と数が決まっている
let nameAge: [string, number] = ["田中", 25];
```

### タプルの活用例

```typescript
// 座標を表すタプル
let point: [number, number] = [10, 20];

// HTTPレスポンスを表すタプル（ステータスコードとメッセージ）
let response: [number, string] = [200, "OK"];

// 名前と点数と合格/不合格
let result: [string, number, boolean] = ["田中", 85, true];
```

## any型（使うべきでない理由）

`any` は「どんな型でもOK」という特殊な型です。

```typescript
let anything: any = "文字列";
anything = 42;          // OK
anything = true;        // OK
anything = [1, 2, 3];   // OK

// anyを使うとメソッド呼び出しもチェックされない
anything.toUpperCase();  // 実行時にエラーになる可能性があるが、コンパイルは通る
anything.nonExistentMethod(); // これもコンパイルが通ってしまう！
```

**anyを使うとTypeScriptを使う意味がなくなります。** 型チェックが完全にオフになるからです。

```typescript
// 悪い例: anyを使うとバグが見つからない
function add(a: any, b: any): any {
  return a + b;
}
add("5", 3); // "53" になるがエラーにならない

// 良い例: 型を明示する
function addNumbers(a: number, b: number): number {
  return a + b;
}
addNumbers("5", 3); // エラー！ バグを事前に防げる
```

## void型

`void` は「何も返さない」ことを表す型です。戻り値がない関数に使います。

```typescript
// 何も返さない関数（console.logで出力するだけ）
function showMessage(message: string): void {
  console.log(message);
  // returnがない、またはreturn;だけ
}

// 戻り値を使おうとすると意味がないことが分かる
const result = showMessage("こんにちは"); // resultはvoid型（使い道がない）
```

### JavaScriptとの比較

```javascript
// JavaScript - 戻り値がないことが分からない
function showMessage(message) {
  console.log(message);
}
const result = showMessage("こんにちは"); // undefinedが入るが気づきにくい
```

## unknown型

`unknown` は `any` の安全な代替です。**値を使う前に型チェックが必要**です。

```typescript
let value: unknown = "こんにちは";

// unknownのままでは操作できない
// value.toUpperCase(); // エラー！ unknownのままではメソッドを呼べない

// 型チェックをしてから使う
if (typeof value === "string") {
  console.log(value.toUpperCase()); // OK！ stringと確認できた
}

if (typeof value === "number") {
  console.log(value.toFixed(2)); // OK！ numberと確認できた
}
```

### anyとunknownの比較

```typescript
// any: 何でもできてしまう（危険）
let a: any = "hello";
a.toFixed(2);  // コンパイルは通るが、実行時にエラー

// unknown: 型チェックしないと使えない（安全）
let b: unknown = "hello";
// b.toFixed(2);  // コンパイルエラー（安全！）
if (typeof b === "number") {
  b.toFixed(2);  // 型チェック後なのでOK
}
```

---

# 演習パート

## 演習: 学生の成績管理システム

タプルと配列を使って、学生の成績データを管理するプログラムを作成します。

### ファイル
- 演習ファイル: `exercises/exercise.ts`
- 解答ファイル: `exercises/answer.ts`

### 実行方法
```bash
npx tsx exercises/exercise.ts
```

### ヒント

<details>
<summary>ヒント1: タプルの定義</summary>

学生1人分のデータをタプルで表現できます。
```typescript
// [名前, 科目, 点数] のタプル
let record: [string, string, number] = ["田中", "数学", 85];
```
</details>

<details>
<summary>ヒント2: タプルの配列</summary>

タプルを配列に入れて複数の成績を管理できます。
```typescript
let records: [string, string, number][] = [
  ["田中", "数学", 85],
  ["田中", "英語", 92],
];
```
</details>

<details>
<summary>ヒント3: 配列のメソッド</summary>

filterやreduceを使って集計できます。型注釈が付いているので安心して操作できます。
```typescript
const filtered = records.filter(r => r[0] === "田中");
const total = filtered.reduce((sum, r) => sum + r[2], 0);
```
</details>

---

# クイズ

## Q1: 次のうち、正しい配列の型注釈はどれですか？

A) `let items: [string] = ["a", "b", "c"];`
B) `let items: string[] = ["a", "b", "c"];`
C) `let items: string = ["a", "b", "c"];`

<details>
<summary>答え</summary>
B) `let items: string[] = ["a", "b", "c"];`

Aはタプル（要素が1つだけの固定長）の型注釈です。Cはstring型（配列型ではない）です。
</details>

## Q2: `any` 型と `unknown` 型の違いは何ですか？

A) 違いはない。どちらも同じ
B) `any` は型チェックがオフになり、`unknown` は使う前に型チェックが必要
C) `unknown` は型チェックがオフになり、`any` は使う前に型チェックが必要

<details>
<summary>答え</summary>
B) `any` は型チェックがオフになり、`unknown` は使う前に型チェックが必要

`any` は何でもできてしまう（危険）のに対し、`unknown` は `typeof` などで型を確認してからでないと操作できません（安全）。
</details>

## Q3: 次のタプルの型定義で、正しい値はどれですか？
```typescript
let data: [string, number, boolean];
```

A) `data = ["hello", true, 42];`
B) `data = ["hello", 42, true];`
C) `data = [42, "hello", true];`

<details>
<summary>答え</summary>
B) `data = ["hello", 42, true];`

タプルは順番も重要です。1番目がstring、2番目がnumber、3番目がbooleanの順番に一致するのはBだけです。
</details>

---

# まとめ

## 今日学んだこと
- **配列型**は `string[]` または `Array<string>` で書く（同じ型の可変長リスト）
- **タプル**は `[string, number]` で書く（異なる型の固定長リスト）
- **any** は型チェックをオフにする危険な型。原則使わない
- **void** は戻り値がない関数に使う型
- **unknown** は `any` の安全な代替。使う前に型チェックが必要

## 次回予告
Day 18では、**関数の型**をさらに詳しく学びます。オプショナル引数、デフォルト引数、関数型の定義など、TypeScriptの関数を自在に扱えるようになります。
