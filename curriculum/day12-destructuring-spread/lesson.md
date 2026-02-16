---
day: 12
title: "分割代入とスプレッド構文"
prev: day11-higher-order-functions
next: day13-modules
estimated_minutes: 10
prerequisites: "配列の基本（Day 6）、オブジェクトの基本（Day 7）"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、分割代入（Destructuring）とスプレッド構文（Spread Syntax）を学ぶ。

## 教え方の流れ
1. まず配列の分割代入から始める（シンプルなので理解しやすい）
2. 次にオブジェクトの分割代入に進む（実務で最も使う）
3. デフォルト値とリネームを紹介する
4. スプレッド構文を配列・オブジェクトそれぞれで学ぶ
5. 残余引数（rest parameters）を紹介する
6. 演習で API レスポンス風のデータを扱い、実務感覚を養う

## 重点ポイント
- 分割代入は「取り出す」、スプレッドは「展開する」という違い
- オブジェクトの分割代入では変数名がプロパティ名と一致する必要がある
- スプレッドによるシャローコピー（浅いコピー）の概念

## つまずきやすいポイントへの対処法
- 「分割代入の {} と オブジェクトリテラルの {} の違い」→ 左辺にあれば分割代入
- 「スプレッドと残余引数の ... の違い」→ 使う場所で意味が変わる
- 「ネストしたオブジェクトのコピーは浅い」→ 実例で確認させる

---

# 理解パート

## 1. 配列の分割代入

配列から値を取り出して、個別の変数に代入できます。

```javascript
const colors = ["赤", "青", "緑"];

// 従来の書き方
const first = colors[0];
const second = colors[1];
const third = colors[2];

// 分割代入を使う
const [red, blue, green] = colors;
console.log(red);   // "赤"
console.log(blue);  // "青"
console.log(green); // "緑"
```

### 要素のスキップ

```javascript
const numbers = [1, 2, 3, 4, 5];

// 2番目をスキップ
const [a, , c] = numbers;
console.log(a); // 1
console.log(c); // 3
```

### デフォルト値

```javascript
const colors = ["赤"];

// 配列に値がない場合のデフォルト値
const [primary, secondary = "白"] = colors;
console.log(primary);   // "赤"
console.log(secondary); // "白"（配列にないのでデフォルト値）
```

### 変数の入れ替え（スワップ）

```javascript
let x = 10;
let y = 20;

// 分割代入で簡単に入れ替え
[x, y] = [y, x];
console.log(x); // 20
console.log(y); // 10
```

---

## 2. オブジェクトの分割代入

オブジェクトのプロパティを個別の変数に取り出せます。**変数名はプロパティ名と同じ**にします。

```javascript
const user = {
  name: "田中",
  age: 25,
  email: "tanaka@example.com",
};

// 従来の書き方
const name1 = user.name;
const age1 = user.age;

// 分割代入を使う
const { name, age, email } = user;
console.log(name);  // "田中"
console.log(age);   // 25
console.log(email); // "tanaka@example.com"
```

### 必要なプロパティだけ取り出す

```javascript
const user = {
  name: "田中",
  age: 25,
  email: "tanaka@example.com",
  address: "東京都",
};

// name と email だけ取り出す（age と address は無視）
const { name, email } = user;
console.log(name);  // "田中"
console.log(email); // "tanaka@example.com"
```

### デフォルト値

```javascript
const user = {
  name: "田中",
  age: 25,
};

// role が存在しない場合のデフォルト値
const { name, age, role = "一般" } = user;
console.log(role); // "一般"
```

### リネーム（別名をつける）

```javascript
const user = {
  name: "田中",
  age: 25,
};

// name を userName という変数名で取り出す
const { name: userName, age: userAge } = user;
console.log(userName); // "田中"
console.log(userAge);  // 25
// console.log(name);  // エラー: name は定義されていない
```

### ネストしたオブジェクトの分割代入

```javascript
const user = {
  name: "田中",
  address: {
    city: "東京",
    zip: "100-0001",
  },
};

// ネストしたオブジェクトからも取り出せる
const {
  name,
  address: { city, zip },
} = user;

console.log(name); // "田中"
console.log(city); // "東京"
console.log(zip);  // "100-0001"
```

---

## 3. 関数の引数での分割代入

関数の引数でも分割代入が使えます。非常に実用的です。

```javascript
// 分割代入なし
function greet(user) {
  console.log(`こんにちは、${user.name}さん！（${user.age}歳）`);
}

// 分割代入あり - スッキリ書ける
function greetUser({ name, age }) {
  console.log(`こんにちは、${name}さん！（${age}歳）`);
}

const user = { name: "田中", age: 25, email: "tanaka@example.com" };
greetUser(user); // "こんにちは、田中さん！（25歳）"
```

---

## 4. スプレッド構文（...）- 展開する

`...` を使って配列やオブジェクトを「展開」できます。

### 配列のスプレッド

```javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// 配列の結合
const combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5, 6]

// 配列のコピー
const copy = [...arr1];
console.log(copy);       // [1, 2, 3]
console.log(copy === arr1); // false（別の配列）

// 途中に要素を追加
const withExtra = [...arr1, 99, ...arr2];
console.log(withExtra); // [1, 2, 3, 99, 4, 5, 6]
```

### オブジェクトのスプレッド

```javascript
const defaults = {
  theme: "light",
  language: "ja",
  fontSize: 14,
};

const userSettings = {
  theme: "dark",
  fontSize: 16,
};

// オブジェクトのマージ（後から来たものが優先）
const settings = { ...defaults, ...userSettings };
console.log(settings);
// { theme: "dark", language: "ja", fontSize: 16 }

// オブジェクトのコピー
const copy = { ...defaults };
console.log(copy);            // { theme: "light", language: "ja", fontSize: 14 }
console.log(copy === defaults); // false（別のオブジェクト）
```

### プロパティの追加・上書き

```javascript
const user = { name: "田中", age: 25 };

// プロパティを追加
const userWithRole = { ...user, role: "admin" };
console.log(userWithRole); // { name: "田中", age: 25, role: "admin" }

// プロパティを上書き
const olderUser = { ...user, age: 26 };
console.log(olderUser); // { name: "田中", age: 26 }

// 元のオブジェクトは変わらない
console.log(user); // { name: "田中", age: 25 }
```

---

## 5. 残余引数（Rest Parameters）

`...` を分割代入の左辺で使うと、「残りの要素」をまとめて受け取れます。

### 配列の残余要素

```javascript
const numbers = [1, 2, 3, 4, 5];

const [first, second, ...rest] = numbers;
console.log(first);  // 1
console.log(second); // 2
console.log(rest);   // [3, 4, 5]
```

### オブジェクトの残余プロパティ

```javascript
const user = {
  name: "田中",
  age: 25,
  email: "tanaka@example.com",
  role: "admin",
};

const { name, ...others } = user;
console.log(name);   // "田中"
console.log(others); // { age: 25, email: "tanaka@example.com", role: "admin" }
```

### 関数の残余引数

```javascript
// 引数をいくつでも受け取れる
function sum(...numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}

console.log(sum(1, 2, 3));       // 6
console.log(sum(10, 20, 30, 40)); // 100
```

---

## 6. シャローコピー（浅いコピー）の注意点

スプレッドによるコピーは**1階層目だけ**です。ネストしたオブジェクトは同じ参照を共有します。

```javascript
const original = {
  name: "田中",
  scores: [80, 90, 70],
};

const copy = { ...original };

// 1階層目は独立
copy.name = "佐藤";
console.log(original.name); // "田中"（変わらない）

// ネストした配列は同じ参照！
copy.scores.push(100);
console.log(original.scores); // [80, 90, 70, 100]（変わってしまう！）
```

深いコピーが必要な場合は `structuredClone()` を使います。

```javascript
const deepCopy = structuredClone(original);
deepCopy.scores.push(100);
console.log(original.scores); // [80, 90, 70]（変わらない）
```

---

# 演習パート

## 演習: APIレスポンス風データの操作

API から返ってきた風のデータを使って、分割代入とスプレッド構文を練習しましょう。

1. **オブジェクトの分割代入**: APIレスポンスからデータを取り出す
2. **ネストした分割代入**: ユーザー情報の深い階層にアクセスする
3. **スプレッドでマージ**: デフォルト設定とユーザー設定をマージする
4. **残余引数**: 特定のプロパティを除外する

### ファイルパス
- 演習: `exercises/exercise1.js`
- 解答: `exercises/answer1.js`

### ヒント

<details>
<summary>ヒント1: オブジェクトの分割代入</summary>

`const { status, data } = apiResponse;` のように書きます。
ネストしたプロパティは `const { data: { users } } = apiResponse;` でアクセスできます。

</details>

<details>
<summary>ヒント2: スプレッドでのマージ</summary>

`const merged = { ...defaults, ...overrides };` で後のオブジェクトが優先されます。

</details>

<details>
<summary>ヒント3: 残余引数で除外</summary>

`const { password, ...safeUser } = user;` で password を除外した新しいオブジェクトが作れます。

</details>

---

# クイズ

## Q1: 次のコードの結果は？

```javascript
const { a, b = 10 } = { a: 1 };
console.log(a, b);
```

A) 1 undefined
B) 1 10
C) undefined 10
D) エラー

<details>
<summary>答え</summary>

**B) 1 10**

`a` はオブジェクトに存在するので `1` が代入されます。
`b` はオブジェクトに存在しないので、デフォルト値の `10` が使われます。

</details>

## Q2: スプレッド構文で正しいものは？

```javascript
const obj1 = { x: 1, y: 2 };
const obj2 = { y: 3, z: 4 };
const merged = { ...obj1, ...obj2 };
```

A) `{ x: 1, y: 2, z: 4 }`
B) `{ x: 1, y: 3, z: 4 }`
C) `{ x: 1, y: 2, y: 3, z: 4 }`
D) エラー

<details>
<summary>答え</summary>

**B) `{ x: 1, y: 3, z: 4 }`**

同じキー `y` がある場合、後から展開されたオブジェクト（obj2）の値が優先されます。
これはオブジェクトのマージでよく使われるパターンです。

</details>

## Q3: 次のコードで rest の値は？

```javascript
const [first, ...rest] = [10, 20, 30, 40];
```

A) `20`
B) `[20, 30, 40]`
C) `[30, 40]`
D) `40`

<details>
<summary>答え</summary>

**B) `[20, 30, 40]`**

`first` に `10` が代入され、`...rest` で残りの要素 `[20, 30, 40]` が配列として代入されます。

</details>

---

# まとめ

## 今日学んだこと
- **配列の分割代入**: `const [a, b, c] = array;` で要素を変数に取り出す
- **オブジェクトの分割代入**: `const { name, age } = obj;` でプロパティを変数に取り出す
- **デフォルト値**: `const { role = "一般" } = obj;` で値がない場合のデフォルトを指定
- **リネーム**: `const { name: userName } = obj;` で別の変数名をつける
- **スプレッド構文**: `{ ...obj1, ...obj2 }` でオブジェクトをコピー・マージ
- **残余引数**: `const [first, ...rest] = arr;` で残りの要素をまとめて受け取る
- **シャローコピー**: スプレッドのコピーは1階層目だけ。深い階層は参照が共有される

## 次回予告
Day 13 では**モジュール**を学びます。コードをファイルに分割して管理する方法（export/import）を身につけましょう。
