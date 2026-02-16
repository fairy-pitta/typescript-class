---
day: 18
title: "関数の型"
prev: day17-basic-types
next: day19-interface
estimated_minutes: 10
prerequisites: "Day 17 基本の型"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは関数に関するTypeScriptの型付けを深く学びます。

## 対話の流れ
1. Day 16-17で学んだ基本的な関数の型注釈を復習
2. オプショナル引数とデフォルト引数を紹介（JSの知識と結びつける）
3. 関数型（関数そのものの型）を教える。コールバックとの関連を示す
4. void戻り値の意味を再確認
5. 演習で実践的な関数を書く

## 重点ポイント
- オプショナル引数（?）は「渡しても渡さなくてもいい」引数
- デフォルト引数があればオプショナルは不要（自動的にオプショナル扱い）
- 関数型 `(a: number) => string` は変数に関数を入れるときの型
- Day 11で学んだコールバック（高階関数）との関連を意識させる

## つまずきやすいポイント
- オプショナル引数と通常の引数の順番 → オプショナルは必ず後ろに
- 関数型の `=>` とアロー関数の `=>` の混同 → 型定義の `=>` は戻り値の型を示す
- デフォルト引数がある場合の型注釈 → 型は推論されるので省略可能だが書いてもOK

---

# 理解パート

## 引数の型注釈（復習）

```typescript
function add(a: number, b: number): number {
  return a + b;
}

// アロー関数でも同じ
const multiply = (a: number, b: number): number => {
  return a * b;
};
```

## オプショナル引数（Optional Parameters）

引数名の後に `?` を付けると、**渡しても渡さなくてもよい引数**になります。

```typescript
// middleName はオプショナル（省略可能）
function fullName(firstName: string, lastName: string, middleName?: string): string {
  if (middleName) {
    return `${firstName} ${middleName} ${lastName}`;
  }
  return `${firstName} ${lastName}`;
}

console.log(fullName("太郎", "田中"));            // "太郎 田中"
console.log(fullName("太郎", "田中", "次郎"));     // "太郎 次郎 田中"
```

### 注意: オプショナル引数は必ず後ろに

```typescript
// OK: オプショナル引数が最後
function greet(name: string, greeting?: string): string {
  return `${greeting || "こんにちは"}、${name}さん`;
}

// エラー！: オプショナル引数を前に置くことはできない
// function greet(greeting?: string, name: string): string { ... }
```

### オプショナル引数の型

オプショナル引数の型は自動的に `型 | undefined` になります。

```typescript
function showAge(name: string, age?: number): string {
  // age は number | undefined
  if (age !== undefined) {
    return `${name}は${age}歳です`;
  }
  return `${name}の年齢は不明です`;
}
```

## デフォルト引数（Default Parameters）

JavaScriptと同じく、引数にデフォルト値を設定できます。デフォルト値がある引数は自動的にオプショナル扱いになります。

```typescript
// デフォルト引数: 値が渡されなければデフォルト値を使う
function greet(name: string, greeting: string = "こんにちは"): string {
  return `${greeting}、${name}さん！`;
}

console.log(greet("田中"));              // "こんにちは、田中さん！"
console.log(greet("田中", "おはよう"));   // "おはよう、田中さん！"
```

### JavaScriptとの比較

```javascript
// JavaScript - デフォルト引数の型が分からない
function greet(name, greeting = "こんにちは") {
  return `${greeting}、${name}さん！`;
}
greet(123); // エラーにならないが、意図しない動作
```

```typescript
// TypeScript - 型で安全に
function greet(name: string, greeting: string = "こんにちは"): string {
  return `${greeting}、${name}さん！`;
}
greet(123); // エラー！ numberは渡せない
```

## 関数型（Function Types）

関数そのものを変数に入れたり、引数として渡したりするときに**関数型**を使います。

### 基本の関数型

```typescript
// 関数型: (引数の型) => 戻り値の型
let calculate: (a: number, b: number) => number;

// 関数を代入
calculate = (a, b) => a + b;
console.log(calculate(3, 5)); // 8

calculate = (a, b) => a * b;
console.log(calculate(3, 5)); // 15

// 型が合わない関数は代入できない
// calculate = (a: string) => a.length; // エラー！
```

### コールバック関数の型

Day 11で学んだ高階関数のコールバックにも型を付けられます。

```typescript
// コールバック関数の型を引数で指定
function processNumbers(
  numbers: number[],
  callback: (n: number) => number  // コールバックの型
): number[] {
  return numbers.map(callback);
}

const doubled = processNumbers([1, 2, 3], (n) => n * 2);
console.log(doubled); // [2, 4, 6]

const squared = processNumbers([1, 2, 3], (n) => n ** 2);
console.log(squared); // [1, 4, 9]
```

### 関数型の変数

```typescript
// 型を先に定義してから使う
type MathOperation = (a: number, b: number) => number;

const add: MathOperation = (a, b) => a + b;
const subtract: MathOperation = (a, b) => a - b;
const multiply: MathOperation = (a, b) => a * b;

// 関数を配列に入れて使う
const operations: MathOperation[] = [add, subtract, multiply];
const labels = ["足し算", "引き算", "掛け算"];

operations.forEach((op, i) => {
  console.log(`${labels[i]}: ${op(10, 3)}`);
});
// 足し算: 13
// 引き算: 7
// 掛け算: 30
```

## void戻り値

値を返さない関数には `void` を使います。

```typescript
// ログを出力するだけの関数
function log(message: string): void {
  console.log(`[LOG] ${message}`);
}

// イベントハンドラ的な関数
type EventHandler = (event: string) => void;

const onClick: EventHandler = (event) => {
  console.log(`クリックされました: ${event}`);
};

onClick("ボタンA"); // "クリックされました: ボタンA"
```

## 複数の型注釈パターンまとめ

```typescript
// 1. 通常の関数宣言
function add(a: number, b: number): number {
  return a + b;
}

// 2. アロー関数
const subtract = (a: number, b: number): number => a - b;

// 3. 関数型の変数
let operation: (a: number, b: number) => number;
operation = add;

// 4. オプショナル引数
function greet(name: string, title?: string): string {
  return title ? `${title} ${name}` : name;
}

// 5. デフォルト引数
function repeat(text: string, times: number = 3): string {
  return text.repeat(times);
}

// 6. コールバック
function doTwice(fn: (x: number) => number, value: number): number {
  return fn(fn(value));
}
```

---

# 演習パート

## 演習: 様々な型付き関数を書こう

挨拶関数、計算関数、フィルタ関数を型安全に作成します。

### ファイル
- 演習ファイル: `exercises/exercise.ts`
- 解答ファイル: `exercises/answer.ts`

### 実行方法
```bash
npx tsx exercises/exercise.ts
```

### ヒント

<details>
<summary>ヒント1: オプショナル引数の使い方</summary>

オプショナル引数は `undefined` になる可能性があるので、チェックが必要です。
```typescript
function example(required: string, optional?: number): string {
  if (optional !== undefined) {
    return `${required}: ${optional}`;
  }
  return required;
}
```
</details>

<details>
<summary>ヒント2: 関数型の引数</summary>

関数を引数として渡すときは、その関数の型を明示します。
```typescript
function apply(value: number, fn: (n: number) => number): number {
  return fn(value);
}
```
</details>

<details>
<summary>ヒント3: 配列のフィルタとコールバック</summary>

filterメソッドのコールバックはbooleanを返す関数です。
```typescript
function filterItems(
  items: string[],
  predicate: (item: string) => boolean
): string[] {
  return items.filter(predicate);
}
```
</details>

---

# クイズ

## Q1: 次のコードでエラーになるのはどれですか？

```typescript
function introduce(name: string, age?: number): string {
  return age ? `${name}（${age}歳）` : name;
}
```

A) `introduce("田中")`
B) `introduce("田中", 25)`
C) `introduce("田中", "25")`

<details>
<summary>答え</summary>
C) `introduce("田中", "25")`

ageはオプショナルですが型は `number | undefined` です。文字列 "25" を渡すことはできません。Aは省略可能なのでOK、Bは正しい型なのでOKです。
</details>

## Q2: 次の関数型の定義が意味するものは何ですか？

```typescript
type Formatter = (value: number) => string;
```

A) numberを受け取りstringを返す関数の型
B) stringを受け取りnumberを返す関数の型
C) numberとstringの両方を受け取る関数の型

<details>
<summary>答え</summary>
A) numberを受け取りstringを返す関数の型

`(value: number) => string` は、number型の引数を1つ受け取り、string型の値を返す関数の型です。
</details>

## Q3: デフォルト引数がある場合、`?` は必要ですか？

```typescript
function greet(name: string, greeting: string = "こんにちは"): string {
  return `${greeting}、${name}`;
}
```

A) `?` も必要。`greeting?: string = "こんにちは"` と書くべき
B) `?` は不要。デフォルト値があれば自動的にオプショナル扱い
C) `?` を付けないとエラーになる

<details>
<summary>答え</summary>
B) `?` は不要。デフォルト値があれば自動的にオプショナル扱い

デフォルト値が設定されている引数は、自動的に省略可能になります。`?` と デフォルト値を同時に付けると逆にエラーになります。
</details>

---

# まとめ

## 今日学んだこと
- **オプショナル引数**（`?`）で省略可能な引数を定義できる
- **デフォルト引数**があれば自動的にオプショナル扱いになる
- **関数型** `(a: number) => string` で関数そのものの型を定義できる
- コールバック関数にも型を付けて**安全に高階関数を使える**
- **void** は値を返さない関数の戻り値型

## 次回予告
Day 19では、**オブジェクトの型と interface** を学びます。interfaceを使うと、オブジェクトの構造（どんなプロパティがあるか）を型として定義でき、大きなプログラムでも安全にデータを扱えるようになります。
