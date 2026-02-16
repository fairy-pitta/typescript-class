---
day: 22
title: "ジェネリクス入門"
prev: day21-type-narrowing
next: day23-ts-review
estimated_minutes: 10
prerequisites: "TypeScriptの基本型、Union型、型エイリアス、型の絞り込み"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、TypeScriptのジェネリクスを教える。

## 対話の流れ
1. まず「any を使うと型安全性が失われる」問題を示し、ジェネリクスの必要性を導入する
2. 最もシンプルなジェネリック関数 `identity<T>` から始める
3. 配列を扱うジェネリック関数（最初の要素を返す、最後の要素を返す）を実例として示す
4. ジェネリック型/interfaceを紹介する
5. 制約（extends）で「型パラメータにできる型を限定する」方法を教える
6. 複数の型パラメータ<T, U>を紹介する
7. 演習に誘導する

## 重点ポイント
- ジェネリクスは「型の変数」であることを強調する（関数に値の引数があるように、型にも引数を持たせる）
- any との違いを明確にする（any は型チェックを放棄、ジェネリクスは型チェックを維持したまま柔軟にする）
- `<T>` の T は慣習的な名前であり、任意の名前が使えることを伝える

## つまずきやすいポイントへの対処法
- 「<T> って何？」と混乱する学習者には、「関数の引数と同じ」というアナロジーで説明する
- extends による制約は「T がどんな型でもいいわけではなく、最低限これを持っている型に限定する」と説明する
- 型推論により <T> を明示しなくても使える場面が多いことを示し、過度に怖がらないようにする

---

# 理解パート

## ジェネリクスとは？

ジェネリクスとは、「型をパラメータ（引数）として受け取る」仕組みです。関数に値の引数があるように、型にも引数を持たせることで、型安全性を保ちながら柔軟なコードを書けます。

### any を使う場合の問題

```typescript
// any を使うと何でも受け入れるが、型情報が失われる
function getFirstAny(arr: any[]): any {
  return arr[0];
}

const result = getFirstAny([1, 2, 3]);
// result は any 型 → 型チェックが効かない！
// result.toUpperCase() // 実行時エラーになるが、コンパイルは通ってしまう
```

### ジェネリクスを使う場合

```typescript
// T は「型パラメータ」。使うときに具体的な型が入る
function getFirst<T>(arr: T[]): T {
  return arr[0];
}

const num = getFirst([1, 2, 3]);        // num は number 型
const str = getFirst(["a", "b", "c"]);  // str は string 型

// num.toUpperCase(); // コンパイルエラー！ number に toUpperCase はない
console.log(num.toFixed(2));    // "1.00" - number のメソッドが使える
console.log(str.toUpperCase()); // "A"    - string のメソッドが使える
```

## ジェネリック関数の基本

### シンプルな例: identity関数

```typescript
// T は型パラメータ。呼び出し時に具体的な型が決まる
function identity<T>(value: T): T {
  return value;
}

// 明示的に型を指定する方法
const a = identity<string>("hello");  // a は string 型
const b = identity<number>(42);       // b は number 型

// 型推論に任せる方法（TypeScriptが自動で判断）
const c = identity("hello");  // c は string 型（自動推論）
const d = identity(42);       // d は number 型（自動推論）
```

### 配列操作のジェネリック関数

```typescript
// 配列の最初の要素を返す
function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

// 配列の最後の要素を返す
function getLast<T>(arr: T[]): T | undefined {
  return arr[arr.length - 1];
}

// 配列を逆順にする（元の配列は変更しない）
function reverseArray<T>(arr: T[]): T[] {
  return [...arr].reverse();
}

console.log(getFirst([10, 20, 30]));        // 10
console.log(getLast(["a", "b", "c"]));      // "c"
console.log(reverseArray([1, 2, 3]));       // [3, 2, 1]
```

### 型パラメータの命名規則

| 名前 | 用途 |
|------|------|
| T    | Type（一般的な型） |
| U    | 2つ目の一般的な型 |
| K    | Key（オブジェクトのキー） |
| V    | Value（オブジェクトの値） |
| E    | Element（要素） |

## ジェネリック型 / ジェネリックinterface

型エイリアスやinterfaceにもジェネリクスを使えます。

```typescript
// ジェネリック型エイリアス
type Pair<T> = {
  first: T;
  second: T;
};

const numberPair: Pair<number> = { first: 1, second: 2 };
const stringPair: Pair<string> = { first: "hello", second: "world" };

// ジェネリックinterface
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

// string データのレスポンス
const userResponse: ApiResponse<string> = {
  success: true,
  data: "田中太郎",
  message: "ユーザー名を取得しました",
};

// 配列データのレスポンス
const listResponse: ApiResponse<number[]> = {
  success: true,
  data: [1, 2, 3, 4, 5],
  message: "ID一覧を取得しました",
};

console.log(userResponse.data.toUpperCase()); // コンパイルOK（string）
console.log(listResponse.data.length);        // コンパイルOK（number[]）
```

## 制約（extends）

型パラメータに制約を付けて、「少なくともこのプロパティを持つ型」に限定できます。

```typescript
// T は { length: number } を持つ型に限定される
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

console.log(getLength("hello"));       // 5（string は length を持つ）
console.log(getLength([1, 2, 3]));     // 3（配列は length を持つ）
// console.log(getLength(42));          // エラー！ number は length を持たない
```

### オブジェクトのキーに制約を付ける

```typescript
// K は T のキーに限定される（keyof T）
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person = { name: "太郎", age: 25, city: "東京" };

console.log(getProperty(person, "name")); // "太郎" - string型
console.log(getProperty(person, "age"));  // 25     - number型
// console.log(getProperty(person, "email")); // エラー！ "email" は person のキーにない
```

## 複数の型パラメータ

```typescript
// 2つの型パラメータ T と U
function makePair<T, U>(first: T, second: U): { first: T; second: U } {
  return { first, second };
}

const pair1 = makePair("hello", 42);
// pair1 は { first: string; second: number } 型

const pair2 = makePair(true, [1, 2, 3]);
// pair2 は { first: boolean; second: number[] } 型

console.log(pair1.first.toUpperCase()); // "HELLO"（string のメソッド）
console.log(pair1.second.toFixed(1));   // "42.0" （number のメソッド）
```

### マップ関数の例

```typescript
// 配列の各要素を変換する関数
function mapArray<T, U>(arr: T[], transform: (item: T) => U): U[] {
  const result: U[] = [];
  for (const item of arr) {
    result.push(transform(item));
  }
  return result;
}

const numbers = [1, 2, 3, 4, 5];

// number[] → string[]
const strings = mapArray(numbers, (n) => `No.${n}`);
console.log(strings); // ["No.1", "No.2", "No.3", "No.4", "No.5"]

// number[] → boolean[]
const booleans = mapArray(numbers, (n) => n > 3);
console.log(booleans); // [false, false, false, true, true]
```

---

# 演習パート

## 演習: 汎用ユーティリティ関数をジェネリクスで実装

配列やオブジェクトを扱う汎用的なユーティリティ関数をジェネリクスで実装しましょう。

### 要件
1. `getFirst<T>` - 配列の最初の要素を返す（空配列ならundefined）
2. `getLast<T>` - 配列の最後の要素を返す（空配列ならundefined）
3. `getValue<T, K extends keyof T>` - オブジェクトからキーを指定して値を取得する
4. `wrapInArray<T>` - 任意の値を配列に包んで返す
5. ジェネリックinterface `Result<T>` を定義し、成功/失敗を表現する

### ファイルパス
- 演習ファイル: `exercises/exercise.ts`
- 解答ファイル: `exercises/answer.ts`
- 実行コマンド: `npx tsx exercises/exercise.ts`

### ヒント

<details>
<summary>ヒント1: 配列の最初/最後の要素</summary>

戻り値の型は `T | undefined` にします。配列が空の場合を考慮しましょう。
```typescript
function getFirst<T>(arr: T[]): T | undefined {
  return arr[0]; // 空配列なら undefined が返る
}
```
</details>

<details>
<summary>ヒント2: keyof による制約</summary>

`K extends keyof T` とすることで、K は T のプロパティ名のみを受け付けます。
```typescript
function getValue<T, K extends keyof T>(obj: T, key: K): T[K] { ... }
```
</details>

<details>
<summary>ヒント3: Result型の設計</summary>

discriminated union を組み合わせると便利です。
```typescript
type Result<T> =
  | { success: true; data: T }
  | { success: false; error: string };
```
</details>

---

# クイズ

## Q1. ジェネリクスの基本について

```typescript
function identity<T>(value: T): T {
  return value;
}
const result = identity(42);
```

`result` の型は何になる？

- a) any
- b) unknown
- c) number
- d) T

**答え: c) number**
TypeScriptは引数 `42` から `T = number` と型推論します。そのため `result` は `number` 型になります。

## Q2. extends による制約について

```typescript
function printLength<T extends { length: number }>(value: T): void {
  console.log(value.length);
}
```

以下のうち、呼び出せないものはどれ？

- a) `printLength("hello")`
- b) `printLength([1, 2, 3])`
- c) `printLength(100)`
- d) `printLength({ length: 5, name: "test" })`

**答え: c) `printLength(100)`**
`number` 型には `length` プロパティがないため、制約 `{ length: number }` を満たしません。string、配列、`length` プロパティを持つオブジェクトはすべてOKです。

## Q3. 複数の型パラメータについて

```typescript
function makePair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}
const pair = makePair("hello", 42);
```

`pair` の型は？

- a) [any, any]
- b) [string, number]
- c) (string | number)[]
- d) { first: string; second: number }

**答え: b) [string, number]**
`T = string`、`U = number` と推論されるため、戻り値はタプル型 `[string, number]` になります。

---

# まとめ

## 今日学んだこと
- **ジェネリクス**とは「型のパラメータ（引数）」であり、`any` を使わずに柔軟な型定義ができる
- **ジェネリック関数** `<T>` で、呼び出し時に型が決まる関数を作れる
- **ジェネリック型/interface** で、再利用可能なデータ構造を定義できる
- **制約（extends）** で、型パラメータに条件を付けられる
- **複数の型パラメータ** `<T, U>` で、複数の型を同時に扱える
- TypeScriptの**型推論**により、多くの場合 `<T>` を明示しなくても自動で型が決まる

## 次回予告
次回（Day 23）では**TypeScript基礎の総復習**を行います。Day 16〜22で学んだ基本型、Union型、型エイリアス、型の絞り込み、ジェネリクスなどを活用して「図書館の蔵書管理システム」というミニプロジェクトに挑戦します。
