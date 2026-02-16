---
day: 20
title: "type aliasとunion型"
prev: day19-interface
next: day21-type-narrowing
estimated_minutes: 10
prerequisites: "Day 19 オブジェクトの型とinterface"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは type キーワードと union 型を教えます。Day 19の interface との違いを意識させることが重要です。

## 対話の流れ
1. typeキーワードの基本を教える（interfaceと似ているが違いがある）
2. typeとinterfaceの違いを明確に示す
3. union型の概念を「AまたはB」として教える
4. リテラル型で具体的な値を型として使う方法を示す
5. intersection型を「AかつB」として教える
6. 実践的なAPIレスポンスと信号機の演習で理解を深める

## 重点ポイント
- typeはinterfaceより柔軟（union型やリテラル型も定義できる）
- 「interfaceはオブジェクトの構造用、typeはそれ以外も含む万能型」というガイドライン
- union型はTypeScript特有の強力な機能であることを強調
- リテラル型は「決まった値しか受け取らない」ことでバグを防ぐ

## つまずきやすいポイント
- typeとinterfaceどっちを使えばいい？ → オブジェクトだけならinterface、それ以外はtype。迷ったらtypeでOK
- union型の使いどころが分からない → APIレスポンス（成功/失敗）、状態管理（読込中/完了/エラー）など実例で示す
- intersection型とextendsの違い → 結果はほぼ同じだが、intersectionはtypeで使い、extendsはinterfaceで使う

---

# 理解パート

## type キーワード（Type Alias）

`type` キーワードを使うと、型に**名前（エイリアス）**を付けることができます。

```typescript
// 基本の型に別名を付ける
type UserName = string;
type Age = number;
type IsActive = boolean;

let name: UserName = "田中";
let age: Age = 25;
let active: IsActive = true;
```

### オブジェクトの型をtypeで定義

```typescript
// typeでオブジェクトの型を定義（interfaceと似ている）
type User = {
  name: string;
  age: number;
  email: string;
};

const user: User = {
  name: "田中太郎",
  age: 25,
  email: "tanaka@example.com",
};
```

## typeとinterfaceの違い

### 共通点

どちらもオブジェクトの型を定義できます。

```typescript
// interface
interface UserA {
  name: string;
  age: number;
}

// type
type UserB = {
  name: string;
  age: number;
};

// 使い方は同じ
const a: UserA = { name: "田中", age: 25 };
const b: UserB = { name: "佐藤", age: 30 };
```

### 違い1: typeはオブジェクト以外にも使える

```typescript
// typeはプリミティブ型や関数型にも名前を付けられる
type ID = number;
type Greeting = (name: string) => string;
type StringOrNumber = string | number; // union型（後述）

// interfaceはオブジェクトの型しか定義できない
// interface ID = number; // エラー！
```

### 違い2: 拡張の方法が異なる

```typescript
// interface: extendsで拡張
interface Animal {
  name: string;
}
interface Dog extends Animal {
  breed: string;
}

// type: &（intersection）で拡張
type AnimalType = {
  name: string;
};
type DogType = AnimalType & {
  breed: string;
};
```

### どちらを使えばいい？

| 場面 | おすすめ |
|------|---------|
| オブジェクトの構造を定義 | interface |
| union型やリテラル型を使う | type |
| 関数型に名前を付ける | type |
| 迷ったら | type |

## union型（ユニオン型）

union型は **「AまたはB」** を表す型です。`|`（パイプ）で型を繋げます。

```typescript
// string または number
let id: string | number;

id = "abc123";  // OK（string）
id = 42;        // OK（number）
// id = true;   // エラー！ booleanは許可されていない
```

### union型の活用例

```typescript
// 関数の引数にunion型を使う
function printId(id: string | number): void {
  console.log(`ID: ${id}`);
}

printId("abc123"); // OK
printId(42);       // OK
// printId(true);  // エラー！

// union型の値を使うときは型チェックが必要なことがある
function formatId(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase(); // stringのメソッドを使える
  }
  return id.toFixed(0); // numberのメソッドを使える
}
```

### typeでunion型に名前を付ける

```typescript
type Status = "loading" | "success" | "error";
type Result = string | number;
type Nullable<T> = T | null;

let currentStatus: Status = "loading";
currentStatus = "success"; // OK
// currentStatus = "pending"; // エラー！ 定義にない値は代入できない
```

## リテラル型（Literal Types）

具体的な値そのものを型として使うことができます。

```typescript
// 文字列リテラル型
type Direction = "north" | "south" | "east" | "west";

let dir: Direction = "north"; // OK
// dir = "up"; // エラー！ 定義された4つ以外は使えない

// 数値リテラル型
type DiceNumber = 1 | 2 | 3 | 4 | 5 | 6;

let dice: DiceNumber = 3; // OK
// dice = 7; // エラー！ 1〜6以外は使えない
```

### リテラル型の実践例

```typescript
// HTTPメソッド
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

function sendRequest(url: string, method: HttpMethod): void {
  console.log(`${method} ${url}`);
}

sendRequest("/api/users", "GET");    // OK
sendRequest("/api/users", "POST");   // OK
// sendRequest("/api/users", "PATCH"); // エラー！ 定義にない

// 信号機の色
type TrafficLight = "red" | "yellow" | "green";

function getAction(light: TrafficLight): string {
  switch (light) {
    case "red":
      return "止まれ";
    case "yellow":
      return "注意";
    case "green":
      return "進め";
  }
}

console.log(getAction("red"));   // "止まれ"
console.log(getAction("green")); // "進め"
```

### JavaScriptとの比較

```javascript
// JavaScript - 何でも渡せてしまう
function getAction(light) {
  switch (light) {
    case "red": return "止まれ";
    case "yellow": return "注意";
    case "green": return "進め";
    default: return "不明"; // ここに来る可能性がある
  }
}
getAction("blue"); // "不明"（バグに気づけない）
```

```typescript
// TypeScript - 決まった値しか渡せない
function getAction(light: TrafficLight): string {
  switch (light) {
    case "red": return "止まれ";
    case "yellow": return "注意";
    case "green": return "進め";
  }
  // defaultが不要！全パターン網羅されている
}
// getAction("blue"); // エラー！ コンパイル時にバグを防げる
```

## intersection型（インターセクション型）

intersection型は **「AかつB」** を表す型です。`&` で型を繋げます。

```typescript
type HasName = {
  name: string;
};

type HasAge = {
  age: number;
};

// HasName と HasAge の両方のプロパティを持つ
type Person = HasName & HasAge;

const person: Person = {
  name: "田中",
  age: 25,
  // 両方のプロパティが必須
};

// どちらかが足りないとエラー
// const person2: Person = { name: "佐藤" }; // エラー！ ageが足りない
```

### interface extends と type & の比較

```typescript
// interface extends（Day 19で学んだ方法）
interface Employee extends HasName, HasAge {
  company: string;
}

// type &（同じことをtypeで実現）
type EmployeeType = HasName & HasAge & {
  company: string;
};

// どちらも同じ結果
const emp1: Employee = { name: "田中", age: 25, company: "A社" };
const emp2: EmployeeType = { name: "佐藤", age: 30, company: "B社" };
```

## union型 + interfaceの実践例

APIレスポンスの型を定義する典型的なパターンです。

```typescript
// 成功時のレスポンス
interface SuccessResponse {
  status: "success";
  data: {
    id: number;
    name: string;
  };
}

// エラー時のレスポンス
interface ErrorResponse {
  status: "error";
  errorCode: number;
  message: string;
}

// どちらかのレスポンスが返ってくる
type ApiResponse = SuccessResponse | ErrorResponse;

function handleResponse(response: ApiResponse): void {
  if (response.status === "success") {
    // ここではSuccessResponse型として扱える
    console.log(`成功: ${response.data.name}`);
  } else {
    // ここではErrorResponse型として扱える
    console.log(`エラー: ${response.message} (コード: ${response.errorCode})`);
  }
}

// 使用例
const success: ApiResponse = {
  status: "success",
  data: { id: 1, name: "田中太郎" },
};

const error: ApiResponse = {
  status: "error",
  errorCode: 404,
  message: "ユーザーが見つかりません",
};

handleResponse(success); // "成功: 田中太郎"
handleResponse(error);   // "エラー: ユーザーが見つかりません (コード: 404)"
```

---

# 演習パート

## 演習: APIレスポンスと信号機の型を定義しよう

union型とリテラル型を使って、実践的な型定義を行います。

### ファイル
- 演習ファイル: `exercises/exercise.ts`
- 解答ファイル: `exercises/answer.ts`

### 実行方法
```bash
npx tsx exercises/exercise.ts
```

### ヒント

<details>
<summary>ヒント1: union型の基本</summary>

`|` を使って複数の型を組み合わせます。
```typescript
type Result = "success" | "failure";
type Value = string | number;
```
</details>

<details>
<summary>ヒント2: リテラル型による判別</summary>

共通のプロパティ（statusなど）のリテラル型で判別できます。
```typescript
if (response.status === "success") {
  // SuccessResponse として扱える
}
```
</details>

<details>
<summary>ヒント3: switchで全パターンを網羅</summary>

リテラル型のunionをswitchで網羅的に処理できます。
```typescript
type Color = "red" | "green" | "blue";
function handle(color: Color): string {
  switch (color) {
    case "red": return "赤";
    case "green": return "緑";
    case "blue": return "青";
  }
}
```
</details>

---

# クイズ

## Q1: typeとinterfaceの違いについて正しいものはどれですか？

A) typeとinterfaceは完全に同じで、違いはない
B) typeはunion型やリテラル型も定義でき、interfaceはオブジェクトの構造のみ
C) interfaceの方がtypeより高機能で、typeは使わない方がいい

<details>
<summary>答え</summary>
B) typeはunion型やリテラル型も定義でき、interfaceはオブジェクトの構造のみ

typeはより柔軟で、プリミティブ型、union型、リテラル型なども定義できます。interfaceはオブジェクトの型定義に特化しています。
</details>

## Q2: 次のunion型で代入できる値はどれですか？

```typescript
type Status = "pending" | "active" | "inactive";
let s: Status;
```

A) `s = "Pending";`
B) `s = "active";`
C) `s = "deleted";`

<details>
<summary>答え</summary>
B) `s = "active";`

リテラル型は大文字小文字も含めて完全一致が必要です。"Pending"（大文字P）や"deleted"（定義にない値）はエラーになります。
</details>

## Q3: intersection型 `A & B` はどういう意味ですか？

A) AまたはBのどちらかの型
B) AとBの両方のプロパティを持つ型
C) AからBを除いた型

<details>
<summary>答え</summary>
B) AとBの両方のプロパティを持つ型

`&`（intersection）は「かつ」を意味し、両方の型の全プロパティを持つ型になります。「または」は `|`（union）です。
</details>

---

# まとめ

## 今日学んだこと
- **type** キーワードで型に名前（エイリアス）を付けられる
- **typeとinterfaceの違い**: typeはunion型やリテラル型も定義できる
- **union型**（`|`）は「AまたはB」を表す型
- **リテラル型**は具体的な値そのものを型として使える（"success" | "error" など）
- **intersection型**（`&`）は「AかつB」を表す型
- union型 + リテラル型でAPIレスポンスなどの**パターン分岐を型安全に**実装できる

## 次回予告
Day 21では、**型の絞り込み（Type Narrowing）** を学びます。union型の値を安全に使うための `typeof`、`in`、`instanceof` などのテクニックを習得します。
