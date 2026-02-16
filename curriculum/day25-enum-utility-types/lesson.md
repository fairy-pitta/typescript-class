---
day: 25
title: "Enum・ユーティリティ型"
prev: day24-classes
next: day26-nodejs-ts
estimated_minutes: 10
prerequisites: "TypeScriptの基本型、interface、ジェネリクス"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、TypeScriptのEnum（列挙型）と組み込みユーティリティ型を教える。

## 対話の流れ
1. まず Enum の基本（数値 enum、文字列 enum）を紹介する
2. const enum を紹介し、通常の enum との違いを説明する
3. ユーティリティ型の導入として「既存の型を変換して新しい型を作る」という概念を説明する
4. Partial、Required を紹介する（全プロパティをオプショナル/必須にする）
5. Pick、Omit を紹介する（特定のプロパティを選択/除外する）
6. Record を紹介する（キーと値の型を指定してオブジェクト型を作る）
7. ReturnType を紹介する（関数の戻り値の型を取得する）
8. 演習でユーザー設定画面の型設計に取り組ませる

## 重点ポイント
- Enum は「関連する定数をグループ化する」ためのものであることを強調する
- 文字列 enum の方が実務では読みやすく使いやすいことを伝える
- ユーティリティ型は「既存の型を元に新しい型を簡単に作る」ツールであることを説明する
- 「DRY（Don't Repeat Yourself）」の原則 - 型定義を重複させないためにユーティリティ型を使う

## つまずきやすいポイントへの対処法
- 数値 enum の自動インクリメントが分かりにくいので、具体的な値を見せる
- Partial と Required が「逆の操作」であることを明確にする
- Pick と Omit が「逆の操作」であることを明確にする
- ユーティリティ型のジェネリクス構文に慣れていない場合は、「元の型 → 変換 → 新しい型」の図式で説明する

---

# 理解パート

## Enum（列挙型）

Enumは、関連する定数をグループにまとめて名前を付ける機能です。

### 数値 Enum

```typescript
// デフォルトは 0 から自動的にインクリメント
enum Direction {
  Up,     // 0
  Down,   // 1
  Left,   // 2
  Right,  // 3
}

console.log(Direction.Up);    // 0
console.log(Direction.Right); // 3

// 開始値を指定することもできる
enum StatusCode {
  OK = 200,
  NotFound = 404,
  ServerError = 500,
}

console.log(StatusCode.OK);          // 200
console.log(StatusCode.NotFound);    // 404
console.log(StatusCode.ServerError); // 500

// 関数で使う例
function handleStatus(code: StatusCode): string {
  switch (code) {
    case StatusCode.OK:
      return "成功";
    case StatusCode.NotFound:
      return "見つかりません";
    case StatusCode.ServerError:
      return "サーバーエラー";
    default:
      return "不明なステータス";
  }
}

console.log(handleStatus(StatusCode.OK)); // "成功"
```

### 文字列 Enum

文字列 enum は各メンバーに文字列値を割り当てます。デバッグ時に値が読みやすいのが利点です。

```typescript
enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE",
  Yellow = "YELLOW",
}

console.log(Color.Red);   // "RED"
console.log(Color.Green); // "GREEN"

// 型として使える
function getColorName(color: Color): string {
  switch (color) {
    case Color.Red:
      return "赤";
    case Color.Green:
      return "緑";
    case Color.Blue:
      return "青";
    case Color.Yellow:
      return "黄";
  }
}

console.log(getColorName(Color.Red)); // "赤"
```

### const Enum

`const enum` はコンパイル時に完全にインライン化されるため、より軽量です。

```typescript
const enum Size {
  Small = "S",
  Medium = "M",
  Large = "L",
  ExtraLarge = "XL",
}

// コンパイル後は Size.Small → "S" に直接置き換えられる
const mySize: Size = Size.Medium;
console.log(mySize); // "M"
```

**通常の enum と const enum の違い**:
- 通常の enum: JavaScriptオブジェクトとしてランタイムに存在する
- const enum: コンパイル時にリテラル値に置き換えられ、ランタイムには存在しない（軽量）

## ユーティリティ型

TypeScriptには、既存の型を変換して新しい型を作る「ユーティリティ型」が組み込まれています。

### 基準となるinterface

以下の例では、この `User` interface を基準に説明します。

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  isAdmin: boolean;
}
```

### Partial<T> - すべてのプロパティをオプショナルにする

```typescript
// Partial<User> は全プロパティが「?」付きになる
type PartialUser = Partial<User>;
// 以下と同じ意味:
// {
//   id?: number;
//   name?: string;
//   email?: string;
//   age?: number;
//   isAdmin?: boolean;
// }

// ユースケース: 部分的な更新
function updateUser(id: number, updates: Partial<User>): void {
  console.log(`ユーザー ${id} を更新:`, updates);
  // 実際にはDBを更新する処理
}

// 一部のプロパティだけ渡せる
updateUser(1, { name: "新しい名前" });
updateUser(2, { email: "new@example.com", age: 30 });
```

### Required<T> - すべてのプロパティを必須にする

```typescript
interface UserSettings {
  theme?: string;
  language?: string;
  notifications?: boolean;
}

// Required<UserSettings> は全プロパティが必須になる
type RequiredSettings = Required<UserSettings>;
// {
//   theme: string;
//   language: string;
//   notifications: boolean;
// }

// デフォルト値の設定に便利
const defaultSettings: RequiredSettings = {
  theme: "light",
  language: "ja",
  notifications: true,
};
```

### Pick<T, K> - 特定のプロパティだけを選択する

```typescript
// User から name と email だけを選択
type UserContactInfo = Pick<User, "name" | "email">;
// {
//   name: string;
//   email: string;
// }

// 表示用の型として使う
function displayContact(contact: UserContactInfo): void {
  console.log(`名前: ${contact.name}, メール: ${contact.email}`);
}

const contact: UserContactInfo = { name: "太郎", email: "taro@example.com" };
displayContact(contact);
```

### Omit<T, K> - 特定のプロパティを除外する

```typescript
// User から id と isAdmin を除外
type UserInput = Omit<User, "id" | "isAdmin">;
// {
//   name: string;
//   email: string;
//   age: number;
// }

// ユーザー登録フォームの入力型として使う（id は自動生成、isAdmin はシステムが設定）
function createUser(input: UserInput): User {
  return {
    id: Math.floor(Math.random() * 10000), // ID は自動生成
    ...input,
    isAdmin: false, // デフォルトは管理者ではない
  };
}

const newUser = createUser({ name: "花子", email: "hanako@example.com", age: 28 });
console.log(newUser);
```

### Record<K, V> - キーと値の型を指定してオブジェクト型を作る

```typescript
// キーが string、値が number のオブジェクト
type ScoreBoard = Record<string, number>;

const scores: ScoreBoard = {
  "太郎": 85,
  "花子": 92,
  "次郎": 78,
};

// Enum とも組み合わせられる
enum Fruit {
  Apple = "apple",
  Banana = "banana",
  Orange = "orange",
}

type FruitPrices = Record<Fruit, number>;

const prices: FruitPrices = {
  [Fruit.Apple]: 200,
  [Fruit.Banana]: 100,
  [Fruit.Orange]: 150,
};

console.log(prices[Fruit.Apple]); // 200
```

### ReturnType<T> - 関数の戻り値の型を取得する

```typescript
function getUser() {
  return {
    id: 1,
    name: "太郎",
    email: "taro@example.com",
  };
}

// 関数の戻り値の型を取得
type UserFromFunction = ReturnType<typeof getUser>;
// {
//   id: number;
//   name: string;
//   email: string;
// }

// 別の場所でその型を再利用
function processUser(user: UserFromFunction): void {
  console.log(`処理中: ${user.name}`);
}
```

## ユーティリティ型のまとめ表

| ユーティリティ型 | 説明 | 使いどころ |
|----------------|------|-----------|
| `Partial<T>` | 全プロパティをオプショナルに | 部分更新 |
| `Required<T>` | 全プロパティを必須に | デフォルト値 |
| `Pick<T, K>` | 指定したプロパティだけ選択 | 表示用の型 |
| `Omit<T, K>` | 指定したプロパティを除外 | 入力用の型 |
| `Record<K, V>` | キーと値の型を指定 | マップ/辞書 |
| `ReturnType<T>` | 関数の戻り値の型を取得 | 型の再利用 |

---

# 演習パート

## 演習: ユーザー設定画面の型設計

ユーザー設定画面を想定して、`UserSettings` interface を定義し、ユーティリティ型を使ってさまざまな場面で使う型を作りましょう。

### 要件

**Step 1: Enum と基本 interface**
- `Theme` 文字列 enum（"light", "dark", "system"）
- `Language` 文字列 enum（"ja", "en", "zh"）
- `UserSettings` interface（全プロパティ定義）

**Step 2: Partial で部分更新型を作る**
- `UserSettingsUpdate` = `Partial<UserSettings>`
- `updateSettings` 関数を作る

**Step 3: Pick で表示用の型を作る**
- `DisplaySettings` = テーマと言語だけ
- `NotificationSettings` = 通知関連だけ

**Step 4: Omit で保存用の型を作る**
- `SaveableSettings` = 読み取り専用のプロパティを除外

**Step 5: Record で設定の説明マップを作る**

### ファイルパス
- 演習ファイル: `exercises/exercise.ts`
- 解答ファイル: `exercises/answer.ts`
- 実行コマンド: `npx tsx exercises/exercise.ts`

### ヒント

<details>
<summary>ヒント1: 文字列 Enum の定義</summary>

```typescript
enum Theme {
  Light = "light",
  Dark = "dark",
  System = "system",
}
```
</details>

<details>
<summary>ヒント2: Pick と Omit の使い方</summary>

Pick は「これだけ欲しい」、Omit は「これだけ要らない」です。
```typescript
type DisplaySettings = Pick<UserSettings, "theme" | "language">;
type SaveableSettings = Omit<UserSettings, "userId" | "createdAt">;
```
</details>

<details>
<summary>ヒント3: Record の使い方</summary>

設定項目名をキー、説明文を値にします。
```typescript
type SettingsDescription = Record<keyof UserSettings, string>;
```
</details>

---

# クイズ

## Q1. Enum について

```typescript
enum Status {
  Active,
  Inactive,
  Pending,
}

console.log(Status.Pending);
```

何が表示される？

- a) "Pending"
- b) 2
- c) undefined
- d) "pending"

**答え: b) 2**
数値 enum はデフォルトで 0 から自動インクリメントされます。Active = 0、Inactive = 1、Pending = 2 です。

## Q2. Partial<T> について

```typescript
interface Config {
  host: string;
  port: number;
  debug: boolean;
}

const update: Partial<Config> = { debug: true };
```

このコードはコンパイルできる？

- a) コンパイルできる
- b) エラー（host と port が不足）
- c) エラー（Partial は interface に使えない）

**答え: a) コンパイルできる**
`Partial<Config>` はすべてのプロパティがオプショナルになるため、一部だけ指定しても問題ありません。

## Q3. Pick と Omit について

```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

type ProductSummary = Pick<Product, "id" | "name">;
type ProductInput = Omit<Product, "id">;
```

`ProductSummary` と `ProductInput` のプロパティはそれぞれ何？

- a) ProductSummary: { id, name }, ProductInput: { name, price, description }
- b) ProductSummary: { price, description }, ProductInput: { id }
- c) ProductSummary: { id, name }, ProductInput: { id }
- d) ProductSummary: { id, name, price, description }, ProductInput: { name, price, description }

**答え: a)**
`Pick` は指定したプロパティだけを選択し、`Omit` は指定したプロパティを除外します。

---

# まとめ

## 今日学んだこと
- **数値 Enum**: 0 から自動インクリメントされる列挙型
- **文字列 Enum**: 各メンバーに文字列値を割り当てる列挙型（実務で推奨）
- **const Enum**: コンパイル時にインライン化される軽量な列挙型
- **Partial<T>**: 全プロパティをオプショナルにする（部分更新に便利）
- **Required<T>**: 全プロパティを必須にする（デフォルト値設定に便利）
- **Pick<T, K>**: 指定プロパティだけを選択する（表示用の型に便利）
- **Omit<T, K>**: 指定プロパティを除外する（入力用の型に便利）
- **Record<K, V>**: キーと値の型を指定してオブジェクト型を作る
- **ReturnType<T>**: 関数の戻り値の型を取得する

## 次回予告
次回（Day 26）では**Node.jsとTypeScript**について学びます。TypeScriptをNode.js環境で動かし、ファイル操作やCLIツールを作る方法を身につけます。
