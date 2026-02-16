---
day: 19
title: "オブジェクトの型とinterface"
prev: day18-function-types
next: day20-type-alias-union
estimated_minutes: 10
prerequisites: "Day 18 関数の型"
---

# CLAUDE_INSTRUCTIONS

このレッスンではinterfaceを使ったオブジェクトの型定義を教えます。

## 対話の流れ
1. Day 7で学んだJavaScriptのオブジェクトを復習
2. オブジェクトに型をつけるとどう嬉しいかを示す
3. interfaceの基本文法を教える
4. オプショナルプロパティ、readonly、extendsを段階的に導入
5. 実践的なブログアプリのデータモデルを演習で作る

## 重点ポイント
- interfaceは「オブジェクトの設計図」であると伝える
- JavaScriptのオブジェクトとの対比を常に意識させる
- interfaceのextendsは「設計図の拡張」と説明
- readonlyは「一度設定したら変更できない」ことを示す

## つまずきやすいポイント
- interfaceとオブジェクトリテラルの型の違い → interfaceは名前付き再利用可能、リテラルはその場限り
- extendsの概念が分からない → 「基本の設計図に追加情報を足す」と説明
- readonlyの意味 → constは変数に対して使い、readonlyはプロパティに対して使う

---

# 理解パート

## オブジェクトの型注釈

JavaScriptのオブジェクトにも型を付けることができます。

### インラインでの型注釈

```typescript
// オブジェクトの型をインラインで書く
let user: { name: string; age: number; email: string } = {
  name: "田中太郎",
  age: 25,
  email: "tanaka@example.com",
};

// 存在しないプロパティにアクセスするとエラー
// console.log(user.phone); // エラー！ phoneプロパティは定義されていない

// 型が違う値を代入するとエラー
// user.age = "二十五"; // エラー！ numberにstringは代入できない
```

### JavaScriptとの比較

```javascript
// JavaScript - プロパティのスペルミスに気づけない
let user = { name: "田中", age: 25 };
console.log(user.naem); // undefinedが表示されるだけ（スペルミスに気づけない）
```

```typescript
// TypeScript - スペルミスをエラーで教えてくれる
let user: { name: string; age: number } = { name: "田中", age: 25 };
// console.log(user.naem); // エラー！ 'naem'は存在しない。'name'のこと？
```

## interface宣言

同じ構造のオブジェクトを何度も使うとき、**interface** で型に名前を付けて再利用できます。

```typescript
// interfaceでオブジェクトの型を定義
interface User {
  name: string;
  age: number;
  email: string;
}

// Userインターフェースを使ってオブジェクトを作成
const user1: User = {
  name: "田中太郎",
  age: 25,
  email: "tanaka@example.com",
};

const user2: User = {
  name: "佐藤花子",
  age: 30,
  email: "sato@example.com",
};

// プロパティが足りないとエラー
// const user3: User = { name: "鈴木" }; // エラー！ ageとemailが足りない

// 余計なプロパティがあってもエラー
// const user4: User = { name: "高橋", age: 28, email: "t@test.com", phone: "090" }; // エラー！
```

### interfaceを使うメリット

```typescript
// interfaceがない場合 → 毎回型を書く必要がある（面倒で読みにくい）
function greetUser(user: { name: string; age: number; email: string }): string {
  return `こんにちは、${user.name}さん`;
}

// interfaceがある場合 → 短くて読みやすい
function greetUser(user: User): string {
  return `こんにちは、${user.name}さん`;
}
```

## オプショナルプロパティ

プロパティ名に `?` を付けると、**あってもなくてもいい**プロパティになります。

```typescript
interface Product {
  name: string;
  price: number;
  description?: string;   // あってもなくてもOK
  discountRate?: number;   // あってもなくてもOK
}

// descriptionとdiscountRateは省略できる
const product1: Product = {
  name: "ノートPC",
  price: 89800,
};

// もちろん書いてもOK
const product2: Product = {
  name: "マウス",
  price: 2980,
  description: "ワイヤレスマウス",
  discountRate: 0.1,
};

// オプショナルプロパティを使う時はチェックが必要
function showProduct(product: Product): void {
  console.log(`${product.name}: ${product.price}円`);
  if (product.description) {
    console.log(`  説明: ${product.description}`);
  }
  if (product.discountRate) {
    const discounted = product.price * (1 - product.discountRate);
    console.log(`  割引後: ${discounted}円`);
  }
}
```

## readonlyプロパティ

`readonly` を付けると、**一度設定したら変更できない**プロパティになります。

```typescript
interface Config {
  readonly apiUrl: string;
  readonly maxRetries: number;
  timeout: number; // これは変更可能
}

const config: Config = {
  apiUrl: "https://api.example.com",
  maxRetries: 3,
  timeout: 5000,
};

// readonlyプロパティは変更できない
// config.apiUrl = "https://other.com"; // エラー！ readonlyなので変更不可
// config.maxRetries = 5;               // エラー！

// readonlyでないプロパティは変更できる
config.timeout = 10000; // OK
```

### constとreadonlyの違い

```typescript
// const → 変数の再代入を防ぐ
const name = "田中";
// name = "佐藤"; // エラー！ constなので再代入不可

// readonly → オブジェクトのプロパティ変更を防ぐ
interface User {
  readonly id: number;
  name: string;
}
const user: User = { id: 1, name: "田中" };
// user.id = 2;    // エラー！ readonlyなので変更不可
user.name = "佐藤"; // OK（readonlyではないので変更可能）
```

## interfaceの拡張（extends）

`extends` を使って、既存のinterfaceに**プロパティを追加した新しいinterface**を作れます。

```typescript
// 基本のユーザー情報
interface User {
  name: string;
  email: string;
}

// Userを拡張して管理者情報を追加
interface AdminUser extends User {
  role: string;
  permissions: string[];
}

// AdminUserはUserの全プロパティ + 追加プロパティを持つ
const admin: AdminUser = {
  name: "管理者太郎",
  email: "admin@example.com",
  role: "super_admin",
  permissions: ["read", "write", "delete"],
};

// Userのプロパティが足りないとエラー
// const admin2: AdminUser = {
//   role: "admin",
//   permissions: ["read"],
// }; // エラー！ nameとemailが足りない
```

### 複数のinterfaceを拡張

```typescript
interface HasName {
  name: string;
}

interface HasAge {
  age: number;
}

// 複数のinterfaceを同時に拡張
interface Person extends HasName, HasAge {
  occupation: string;
}

const person: Person = {
  name: "田中",
  age: 30,
  occupation: "エンジニア",
};
```

## 関数シグネチャをinterfaceで定義

interfaceの中に関数（メソッド）も定義できます。

```typescript
interface Calculator {
  add(a: number, b: number): number;
  subtract(a: number, b: number): number;
  // メソッド名(引数): 戻り値 の形式
}

const calc: Calculator = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
};

console.log(calc.add(10, 3));      // 13
console.log(calc.subtract(10, 3)); // 7
```

### オブジェクトにメソッドを含むinterface

```typescript
interface User {
  name: string;
  age: number;
  greet(): string;                    // 引数なしでstringを返す
  isOlderThan(otherAge: number): boolean; // numberを受け取りbooleanを返す
}

const user: User = {
  name: "田中",
  age: 25,
  greet() {
    return `こんにちは、${this.name}です`;
  },
  isOlderThan(otherAge) {
    return this.age > otherAge;
  },
};

console.log(user.greet());          // "こんにちは、田中です"
console.log(user.isOlderThan(20));  // true
```

---

# 演習パート

## 演習: ブログ記事のデータモデルを作ろう

interfaceを使って、ブログアプリのデータ構造（Author、Post、Comment）を定義し、データを作成・表示します。

### ファイル
- 演習ファイル: `exercises/exercise.ts`
- 解答ファイル: `exercises/answer.ts`

### 実行方法
```bash
npx tsx exercises/exercise.ts
```

### ヒント

<details>
<summary>ヒント1: interfaceの基本構文</summary>

```typescript
interface Author {
  name: string;
  email: string;
}
```
プロパティごとに型を指定します。
</details>

<details>
<summary>ヒント2: interfaceを別のinterfaceで使う</summary>

interfaceのプロパティの型として別のinterfaceを使えます。
```typescript
interface Post {
  title: string;
  author: Author;  // Author interfaceを型として使用
}
```
</details>

<details>
<summary>ヒント3: extendsで拡張する</summary>

基本のinterfaceを拡張して新しいinterfaceを作れます。
```typescript
interface DetailedAuthor extends Author {
  bio: string;
  website?: string; // オプショナル
}
```
</details>

---

# クイズ

## Q1: 次のinterfaceに対して正しいオブジェクトはどれですか？

```typescript
interface Book {
  title: string;
  pages: number;
  isbn?: string;
}
```

A) `{ title: "TS入門", pages: 300 }`
B) `{ title: "TS入門" }`
C) `{ title: "TS入門", pages: "300ページ" }`

<details>
<summary>答え</summary>
A) `{ title: "TS入門", pages: 300 }`

isbnはオプショナル（?付き）なので省略可能です。Bはpagesが足りないのでエラー。Cはpagesがstringなのでエラーです。
</details>

## Q2: readonlyプロパティについて正しいのはどれですか？

A) readonlyプロパティは宣言時に値を設定できない
B) readonlyプロパティは一度設定したら変更できない
C) readonlyプロパティはconstと全く同じ

<details>
<summary>答え</summary>
B) readonlyプロパティは一度設定したら変更できない

readonlyはオブジェクトのプロパティの変更を防ぎます。constは変数の再代入を防ぐもので、対象が異なります。
</details>

## Q3: extendsは何のために使いますか？

A) interfaceを削除するため
B) 既存のinterfaceにプロパティを追加した新しいinterfaceを作るため
C) interfaceの全プロパティをオプショナルにするため

<details>
<summary>答え</summary>
B) 既存のinterfaceにプロパティを追加した新しいinterfaceを作るため

extendsを使うと、元のinterfaceの全プロパティを引き継いだ上で、新しいプロパティを追加したinterfaceを定義できます。
</details>

---

# まとめ

## 今日学んだこと
- **オブジェクトの型注釈**でプロパティの型を明示できる
- **interface** でオブジェクトの型に名前を付けて再利用できる
- **オプショナルプロパティ**（`?`）で省略可能なプロパティを定義できる
- **readonly** で変更不可のプロパティを定義できる
- **extends** で既存のinterfaceを拡張して新しいinterfaceを作れる
- interfaceの中に**メソッドのシグネチャ**も定義できる

## 次回予告
Day 20では、**type aliasとunion型**を学びます。typeキーワードを使った型定義、interfaceとの違い、union型（AまたはB）、リテラル型、intersection型（AかつB）など、より柔軟な型定義ができるようになります。
