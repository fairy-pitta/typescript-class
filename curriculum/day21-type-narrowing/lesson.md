---
day: 21
title: "型の絞り込み (Type Narrowing)"
prev: day20-type-alias-union
next: day22-generics
estimated_minutes: 10
prerequisites: "TypeScriptの基本型、Union型、型エイリアスの理解"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、TypeScriptの型の絞り込み（Type Narrowing）を教える。

## 対話の流れ
1. まず「Union型を使うと、どの型なのか分からない場面がある」ことを復習し、そこから型ガードの必要性を導入する
2. typeof型ガードを最初に紹介する（最もシンプルで直感的）
3. in演算子、instanceofと段階的に進める
4. discriminated union（判別可能なUnion型）を丁寧に説明する（実務で最も重要）
5. ユーザー定義型ガード（is キーワード）を紹介する
6. never型と網羅性チェックを最後に説明する（全パターンを処理したことをコンパイラに保証させる）
7. 演習で図形の面積計算に取り組ませる

## 重点ポイント
- 型の絞り込みは「TypeScriptコンパイラに対して、今この変数はこの型だよ」と教える行為であることを強調する
- discriminated unionパターンは実務で頻出であることを伝える
- never型による網羅性チェックは「将来の型追加時にエラーで気づける」という安全網であることを説明する

## つまずきやすいポイントへの対処法
- typeof null が "object" を返すことに混乱する学習者がいるので注意する
- ユーザー定義型ガードの `is` 構文は初見で分かりにくいので、戻り値が boolean であること・型情報を伝える役割であることを丁寧に説明する
- switch文のdefaultでnever型に代入するパターンは「なぜこれが必要か」を具体例で示す

---

# 理解パート

## 型の絞り込みとは？

TypeScriptでは、Union型を使うと一つの変数が複数の型を持つ可能性があります。しかし、実際にコードを書くときは「今この値はどの型なのか」を特定して処理したい場面がほとんどです。

型の絞り込み（Type Narrowing）とは、条件分岐などを使って変数の型を特定していく仕組みのことです。TypeScriptコンパイラは、コードの流れを追って「この時点ではこの型だ」と自動的に判断してくれます。

```typescript
// Union型の変数 - string か number のどちらか
function printValue(value: string | number): void {
  // ここでは value は string | number

  if (typeof value === "string") {
    // ここでは value は string に絞り込まれている！
    console.log(value.toUpperCase()); // string のメソッドが使える
  } else {
    // ここでは value は number に絞り込まれている！
    console.log(value.toFixed(2)); // number のメソッドが使える
  }
}

printValue("hello"); // "HELLO"
printValue(42);      // "42.00"
```

## typeof 型ガード

`typeof` 演算子を使った型の絞り込みは最もシンプルな方法です。

```typescript
function describe(input: string | number | boolean): string {
  if (typeof input === "string") {
    return `文字列: "${input}"（${input.length}文字）`;
  } else if (typeof input === "number") {
    return `数値: ${input}（${input > 0 ? "正" : input < 0 ? "負" : "ゼロ"}）`;
  } else {
    // input は boolean に絞り込まれる
    return `真偽値: ${input ? "真" : "偽"}`;
  }
}

console.log(describe("TypeScript")); // 文字列: "TypeScript"（10文字）
console.log(describe(-5));           // 数値: -5（負）
console.log(describe(true));         // 真偽値: 真
```

### typeof で判別できる型

| typeof の結果 | 対応する型 |
|--------------|-----------|
| "string"     | string    |
| "number"     | number    |
| "boolean"    | boolean   |
| "undefined"  | undefined |
| "object"     | object, null（注意！） |
| "function"   | Function  |
| "bigint"     | bigint    |
| "symbol"     | symbol    |

**注意**: `typeof null` は `"object"` を返します。これはJavaScriptの歴史的なバグですが、互換性のため修正されていません。nullチェックは `=== null` で行いましょう。

## in 演算子による絞り込み

`in` 演算子は「オブジェクトが特定のプロパティを持っているか」をチェックします。

```typescript
type Dog = {
  name: string;
  bark: () => void;
};

type Cat = {
  name: string;
  meow: () => void;
};

function makeSound(animal: Dog | Cat): void {
  if ("bark" in animal) {
    // animal は Dog に絞り込まれる
    animal.bark();
  } else {
    // animal は Cat に絞り込まれる
    animal.meow();
  }
}

const myDog: Dog = { name: "ポチ", bark: () => console.log("ワンワン！") };
const myCat: Cat = { name: "タマ", meow: () => console.log("ニャー！") };

makeSound(myDog); // ワンワン！
makeSound(myCat); // ニャー！
```

## instanceof による絞り込み

`instanceof` はクラスのインスタンスかどうかを判別します。

```typescript
class ValidationError {
  constructor(public message: string, public field: string) {}
}

class NetworkError {
  constructor(public message: string, public statusCode: number) {}
}

function handleError(error: ValidationError | NetworkError): string {
  if (error instanceof ValidationError) {
    // error は ValidationError に絞り込まれる
    return `入力エラー: ${error.field} - ${error.message}`;
  } else {
    // error は NetworkError に絞り込まれる
    return `通信エラー: ${error.statusCode} - ${error.message}`;
  }
}

console.log(handleError(new ValidationError("必須です", "email")));
// 入力エラー: email - 必須です

console.log(handleError(new NetworkError("サーバーエラー", 500)));
// 通信エラー: 500 - サーバーエラー
```

## Discriminated Union（判別可能なUnion型）

実務で最もよく使われるパターンです。各型に共通の「タグ」プロパティ（リテラル型）を持たせ、それで判別します。

```typescript
// kind プロパティがタグ（判別用）
type Circle = {
  kind: "circle";
  radius: number;
};

type Rectangle = {
  kind: "rectangle";
  width: number;
  height: number;
};

type Triangle = {
  kind: "triangle";
  base: number;
  height: number;
};

// Discriminated Union
type Shape = Circle | Rectangle | Triangle;

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      // shape は Circle に絞り込まれる
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      // shape は Rectangle に絞り込まれる
      return shape.width * shape.height;
    case "triangle":
      // shape は Triangle に絞り込まれる
      return (shape.base * shape.height) / 2;
  }
}

const circle: Circle = { kind: "circle", radius: 5 };
const rect: Rectangle = { kind: "rectangle", width: 10, height: 3 };
const tri: Triangle = { kind: "triangle", base: 8, height: 4 };

console.log(`円の面積: ${getArea(circle).toFixed(2)}`);      // 円の面積: 78.54
console.log(`長方形の面積: ${getArea(rect)}`);                // 長方形の面積: 30
console.log(`三角形の面積: ${getArea(tri)}`);                 // 三角形の面積: 16
```

## ユーザー定義型ガード（is キーワード）

TypeScriptが自動で判別できない場合、自分で型ガード関数を作ることができます。戻り値の型に `引数 is 型` と書きます。

```typescript
type Fish = {
  name: string;
  swim: () => void;
};

type Bird = {
  name: string;
  fly: () => void;
};

// ユーザー定義型ガード
function isFish(animal: Fish | Bird): animal is Fish {
  return (animal as Fish).swim !== undefined;
}

function move(animal: Fish | Bird): void {
  if (isFish(animal)) {
    // animal は Fish に絞り込まれる
    console.log(`${animal.name}が泳いでいます`);
    animal.swim();
  } else {
    // animal は Bird に絞り込まれる
    console.log(`${animal.name}が飛んでいます`);
    animal.fly();
  }
}

const salmon: Fish = { name: "サケ", swim: () => console.log("スイスイ") };
const eagle: Bird = { name: "ワシ", fly: () => console.log("バサバサ") };

move(salmon); // サケが泳いでいます / スイスイ
move(eagle);  // ワシが飛んでいます / バサバサ
```

## never 型と網羅性チェック

`never` 型は「到達し得ない」ことを表す型です。switch文のdefaultで `never` 型に代入することで、すべてのケースを処理しているかコンパイラにチェックさせることができます。

```typescript
type Shape = Circle | Rectangle | Triangle;

function getAreaSafe(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return (shape.base * shape.height) / 2;
    default:
      // すべてのケースを処理していれば、ここには到達しない
      // shape は never 型になる
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}
```

もし将来 `Shape` に新しい型（例: `Pentagon`）を追加したのに switch のケースを書き忘れると、default に到達する可能性が生まれるため、`never` への代入でコンパイルエラーになります。これにより、型の追加漏れに気づくことができます。

```typescript
// もし Pentagon を追加したら...
type Pentagon = { kind: "pentagon"; side: number };
type Shape = Circle | Rectangle | Triangle | Pentagon;

// getAreaSafe 関数の default で
// 「型 'Pentagon' を型 'never' に割り当てることはできません」
// というエラーが出る！ → case "pentagon" を書き忘れていると分かる
```

---

# 演習パート

## 演習: 図形の面積計算システム

図形（円・四角形・三角形）をUnion型で定義し、型の絞り込みを使って面積を計算する関数群を作りましょう。

### 要件
1. 3つの図形型（Circle, Rectangle, Triangle）をdiscriminated unionで定義する
2. `calculateArea` 関数をswitch文で実装し、never型で網羅性を保証する
3. `describeShape` 関数で図形の情報を日本語で返す
4. ユーザー定義型ガード `isLargeShape` を作り、面積が100以上かを判定する

### ファイルパス
- 演習ファイル: `exercises/exercise.ts`
- 解答ファイル: `exercises/answer.ts`
- 実行コマンド: `npx tsx exercises/exercise.ts`

### ヒント

<details>
<summary>ヒント1: discriminated union の定義</summary>

各図形型に `kind` プロパティを持たせましょう。
```typescript
type Circle = { kind: "circle"; radius: number };
```
</details>

<details>
<summary>ヒント2: never型の網羅性チェック</summary>

switch文のdefaultで変数をnever型に代入します。
```typescript
default:
  const _exhaustiveCheck: never = shape;
  return _exhaustiveCheck;
```
</details>

<details>
<summary>ヒント3: ユーザー定義型ガード</summary>

戻り値の型を `引数名 is 型` にします。関数内部ではboolean値を返します。
```typescript
function isLargeShape(shape: Shape): shape is Shape {
  return calculateArea(shape) >= 100;
}
```
</details>

---

# クイズ

## Q1. typeof型ガードについて

```typescript
function check(value: string | number | null) {
  if (typeof value === "object") {
    // ここで value の型は？
  }
}
```

- a) object
- b) null
- c) string | number | null
- d) object | null

**答え: b) null**
`typeof null` は `"object"` を返します。string と number は typeof が "object" にならないので、この分岐に入るのは null だけです。つまり value は `null` に絞り込まれます。

## Q2. discriminated union について

```typescript
type Success = { status: "ok"; data: string };
type Failure = { status: "error"; message: string };
type Result = Success | Failure;

function handle(result: Result) {
  if (result.status === "ok") {
    console.log(result.data);
  }
}
```

上記のコードでコンパイルエラーは発生する？

- a) エラーになる（data プロパティは Result に存在しない）
- b) エラーにならない（status で型が絞り込まれるため）
- c) エラーになる（status は文字列リテラル型にならない）

**答え: b) エラーにならない**
`result.status === "ok"` で result が Success 型に絞り込まれるため、`result.data` に安全にアクセスできます。これが discriminated union の力です。

## Q3. never型の網羅性チェックについて

```typescript
type Color = "red" | "blue" | "green";

function getHex(color: Color): string {
  switch (color) {
    case "red": return "#ff0000";
    case "blue": return "#0000ff";
    default:
      const _check: never = color;
      return _check;
  }
}
```

このコードはコンパイルできる？

- a) コンパイルできる
- b) コンパイルエラー（"green" の case が不足している）
- c) コンパイルエラー（never への代入構文が間違っている）

**答え: b) コンパイルエラー**
"green" の case が処理されていないため、default に到達したとき color は `"green"` 型になります。`"green"` を `never` 型に代入できないのでコンパイルエラーになります。

---

# まとめ

## 今日学んだこと
- **typeof型ガード**: プリミティブ型の判別に使う（`typeof value === "string"` など）
- **in演算子**: オブジェクトのプロパティの有無で型を判別する
- **instanceof**: クラスのインスタンスかどうかで型を判別する
- **Discriminated Union**: 共通のタグプロパティ（リテラル型）で型を判別する（実務で最重要）
- **ユーザー定義型ガード（is）**: 自分で型判定関数を作る
- **never型と網羅性チェック**: すべてのケースを処理したことをコンパイラに保証させる

## 次回予告
次回（Day 22）では**ジェネリクス**を学びます。「any を使わずに、さまざまな型に対応できる柔軟な関数や型」を作る方法です。型の安全性を保ちながら再利用性の高いコードを書けるようになります。
