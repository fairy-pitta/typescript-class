---
day: 16
title: "TypeScriptとは"
prev: day15-error-handling
next: day17-basic-types
estimated_minutes: 10
prerequisites: "Day 1〜15のJavaScript基礎"
---

# CLAUDE_INSTRUCTIONS

このレッスンはJavaScriptからTypeScriptへの橋渡しとなる重要な回です。以下の点に注意して教えてください。

## 対話の流れ
1. まず「JavaScriptで困ったことはありますか？」と問いかけ、型がないことによる問題を引き出す
2. TypeScriptがその問題をどう解決するかを具体例で示す
3. 型注釈の書き方を実際にコードを書きながら教える
4. `npx tsx` での実行方法を丁寧に説明する

## 重点ポイント
- TypeScriptは「JavaScriptに型を足したもの」であり、新しい言語ではないことを強調
- 型があることで「コードを書いている段階で」エラーに気づけることのメリット
- コンパイルの概念（TSはそのままブラウザで動かない → JSに変換する）
- tsxを使えばコンパイルなしで直接実行できる便利さ

## つまずきやすいポイント
- 「型を書くのが面倒」→ 最初は面倒に感じるが、バグが減り結果的に時間短縮になると伝える
- 「JavaScriptと何が違うの？」→ TypeScript = JavaScript + 型。JSのコードはほぼそのままTSとしても動く
- tsxとtscの違いが分からない → tsxは開発時に便利なツール、tscは本番用のコンパイラと説明

---

# 理解パート

## TypeScriptとは何か？

TypeScriptは、Microsoftが開発した**JavaScriptのスーパーセット**（上位互換）です。JavaScriptの全機能に加えて、**型システム**が追加されています。

```
JavaScript + 型システム = TypeScript
```

つまり、今まで学んだJavaScriptのコードは、ほぼそのままTypeScriptとして使えます。

## なぜ型が必要なのか？

### JavaScriptで起こりがちなバグ

```javascript
// JavaScript（型なし）
function add(a, b) {
  return a + b;
}

// 開発者は数値の足し算のつもりだったが...
console.log(add(5, 3));       // 8（正しい）
console.log(add("5", 3));     // "53"（文字列結合になってしまう！）
console.log(add(5, undefined)); // NaN（エラーにならないが、意図しない結果）
```

このバグは**コードを実行するまで気づけません**。大きなプロジェクトでは、こういうバグの原因を見つけるのに何時間もかかることがあります。

### TypeScriptなら事前に防げる

```typescript
// TypeScript（型あり）
function add(a: number, b: number): number {
  return a + b;
}

console.log(add(5, 3));       // 8（正しい）
console.log(add("5", 3));     // エラー！ 文字列は渡せないと教えてくれる
console.log(add(5, undefined)); // エラー！ undefinedは渡せないと教えてくれる
```

TypeScriptでは、**コードを書いている段階で**エラーが表示されます。実行する前にバグを防げるのです。

## 型注釈（Type Annotation）の基本

型注釈とは、変数や関数に「この値は何型か」を明示的に書くことです。

### 変数の型注釈

```typescript
// 変数名: 型 = 値
let name: string = "田中太郎";
let age: number = 25;
let isStudent: boolean = true;

// 型が合わない値を入れるとエラー
name = 123;      // エラー！ string型にnumberは代入できない
age = "二十五";   // エラー！ number型にstringは代入できない
isStudent = "yes"; // エラー！ boolean型にstringは代入できない
```

### JavaScriptとTypeScriptの比較

```javascript
// JavaScript
let message = "こんにちは";
message = 42;  // OK（エラーにならない。でも意図しない動作の原因に）
```

```typescript
// TypeScript
let message: string = "こんにちは";
message = 42;  // エラー！ 型 'number' を型 'string' に割り当てることはできません
```

### 関数の型注釈

```typescript
// 引数と戻り値に型をつける
function greet(name: string): string {
  return `こんにちは、${name}さん！`;
}

console.log(greet("田中"));  // "こんにちは、田中さん！"
console.log(greet(123));     // エラー！ numberはstring型に合わない
```

### 型推論（Type Inference）

TypeScriptは賢いので、明らかな場合は型を自動的に推測してくれます。

```typescript
// 型注釈を書かなくても、TypeScriptが型を推測する
let city = "東京";     // string型と推論される
let population = 1400; // number型と推論される
let isCapital = true;  // boolean型と推論される

city = 100; // エラー！ 推論されたstring型にnumberは代入できない
```

ただし、**関数の引数には必ず型を書く**のがTypeScriptの基本ルールです。

## コンパイルの概念

ブラウザやNode.jsが理解できるのはJavaScriptだけです。TypeScriptは直接実行できないため、**JavaScriptに変換（コンパイル）する**必要があります。

```
TypeScriptコード (.ts) → コンパイラ(tsc) → JavaScriptコード (.js) → 実行
```

### tsxを使った簡単な実行

このコースでは `tsx` というツールを使います。tsxはTypeScriptファイルを**コンパイルなしで直接実行**できる便利なツールです。

```bash
# TypeScriptファイルを直接実行
npx tsx ファイル名.ts
```

通常のコンパイル（参考）：
```bash
# tscでコンパイルしてから実行（本番環境向け）
npx tsc ファイル名.ts   # → ファイル名.js が生成される
node ファイル名.js       # 生成されたJSを実行
```

開発中は `npx tsx` が圧倒的に便利なので、このコースではこちらを使います。

## もう少し実践的な例

```typescript
// ユーザー情報を扱う例
let userName: string = "佐藤花子";
let userAge: number = 30;
let isPremium: boolean = false;

// ユーザー情報を表示する関数
function displayUser(name: string, age: number, premium: boolean): string {
  const status = premium ? "プレミアム会員" : "一般会員";
  return `${name}（${age}歳）- ${status}`;
}

console.log(displayUser(userName, userAge, isPremium));
// "佐藤花子（30歳）- 一般会員"

// 型が違う引数を渡すとエラーで教えてくれる
// displayUser(123, "三十", "yes"); // 全部エラー！
```

---

# 演習パート

## 演習: JavaScriptのコードをTypeScriptに変換しよう

JavaScriptで書かれたコードに型注釈を付けてTypeScriptに変換し、さらに型エラーのあるコードを修正します。

### ファイル
- 演習ファイル: `exercises/exercise.ts`
- 解答ファイル: `exercises/answer.ts`

### 実行方法
```bash
npx tsx exercises/exercise.ts
```

### ヒント

<details>
<summary>ヒント1: 基本の型注釈</summary>

変数には `: string`、`: number`、`: boolean` を付けます。
```typescript
let name: string = "太郎";
```
</details>

<details>
<summary>ヒント2: 関数の型注釈</summary>

引数と戻り値に型を付けます。
```typescript
function 関数名(引数: 型): 戻り値の型 {
  // ...
}
```
</details>

<details>
<summary>ヒント3: 型エラーの修正</summary>

型エラーが出ている箇所は、値の型が宣言した型と一致していません。正しい型の値に修正しましょう。
例: string型の変数に数値が入っていたら、文字列に変換する
</details>

---

# クイズ

## Q1: TypeScriptはJavaScriptとどのような関係ですか？

A) TypeScriptはJavaScriptとは全く別の言語である
B) TypeScriptはJavaScriptのスーパーセット（上位互換）である
C) JavaScriptはTypeScriptのスーパーセットである
D) TypeScriptはJavaScriptの古いバージョンである

<details>
<summary>答え</summary>
B) TypeScriptはJavaScriptのスーパーセット（上位互換）である

TypeScriptはJavaScriptの全ての機能を含み、さらに型システムが追加されています。有効なJavaScriptコードはほぼ全てTypeScriptとしても有効です。
</details>

## Q2: 次のTypeScriptコードでエラーになるのはどれですか？

```typescript
let score: number = 100;
```

A) `score = 200;`
B) `score = "百点";`
C) `score = 99.5;`

<details>
<summary>答え</summary>
B) `score = "百点";`

number型の変数にstring（文字列）を代入しようとしているためエラーになります。A（整数）もC（小数）もnumber型なので問題ありません。
</details>

## Q3: TypeScriptファイルを直接実行するコマンドはどれですか？

A) `node exercise.ts`
B) `npx tsx exercise.ts`
C) `npx tsc exercise.ts`

<details>
<summary>答え</summary>
B) `npx tsx exercise.ts`

`tsx` はTypeScriptファイルを直接実行できるツールです。`node` はJSファイルしか実行できず、`tsc` はコンパイル（JS変換）のみで実行はしません。
</details>

---

# まとめ

## 今日学んだこと
- **TypeScriptはJavaScriptのスーパーセット**で、型システムが追加されている
- **型注釈**を使って変数や関数に型を明示できる（`: string`、`: number`、`: boolean`）
- 型があることで**コードを書いている段階でバグを防げる**
- TypeScriptは直接実行できないため、**コンパイル（JS変換）が必要**
- 開発中は **`npx tsx`** で手軽に実行できる

## 次回予告
Day 17では、TypeScriptの**基本の型**をさらに深掘りします。配列の型、タプル、any、void、unknownなど、TypeScriptで使える様々な型を学びます。
