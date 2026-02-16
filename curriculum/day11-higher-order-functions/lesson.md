---
day: 11
title: "配列の高階関数"
prev: day10-js-review
next: day12-destructuring-spread
estimated_minutes: 10
prerequisites: "配列の基本操作（Day 6）、関数の基本（Day 5）"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、配列の高階関数（map/filter/reduce/find/some/every）を深掘りする。

## 教え方の流れ
1. まず「高階関数とは何か」を説明し、コールバック関数の概念を理解させる
2. 各メソッドを1つずつ、具体的な例とともに紹介する
3. メソッドチェーンで複数のメソッドを組み合わせる力を養う
4. 演習で「商品リスト」という実用的な題材を使い、実務に近い感覚を掴ませる

## 重点ポイント
- for ループとの対比で「宣言的な書き方」の良さを伝える
- コールバック関数の引数（value, index, array）を正確に理解させる
- reduce は最初つまずきやすいので、accumulator の動きを丁寧に説明する

## つまずきやすいポイントへの対処法
- 「map と forEach の違いは？」→ map は新しい配列を返す、forEach は返さない
- 「reduce の第2引数（初期値）を忘れる」→ 必ず初期値を書く習慣をつけさせる
- 「filter の条件が逆になる」→ true を返す要素が「残る」と強調する

---

# 理解パート

## 1. 高階関数とは？

**高階関数**とは、「関数を引数として受け取る関数」のことです。
配列のメソッドの多くは高階関数で、処理の内容を「コールバック関数」として渡します。

```javascript
// コールバック関数とは：別の関数に渡される関数のこと
const numbers = [1, 2, 3, 4, 5];

// forEach に「コールバック関数」を渡している
numbers.forEach(function(num) {
  console.log(num);
});

// アロー関数で書くとスッキリ
numbers.forEach((num) => {
  console.log(num);
});
```

### for ループ vs 高階関数

```javascript
const numbers = [1, 2, 3, 4, 5];

// for ループ（命令的：「どうやるか」を書く）
const doubled1 = [];
for (let i = 0; i < numbers.length; i++) {
  doubled1.push(numbers[i] * 2);
}

// map（宣言的：「何をしたいか」を書く）
const doubled2 = numbers.map((num) => num * 2);

console.log(doubled1); // [2, 4, 6, 8, 10]
console.log(doubled2); // [2, 4, 6, 8, 10]
```

高階関数を使うと、コードが短く読みやすくなります。

---

## 2. map - 配列を変換する

`map` は配列の各要素を変換して、**新しい配列**を返します。元の配列は変わりません。

```javascript
const prices = [100, 200, 300, 400, 500];

// 各価格を税込み（10%）にする
const taxIncluded = prices.map((price) => price * 1.1);
console.log(taxIncluded); // [110, 220, 330, 440, 550]

// 元の配列は変わらない
console.log(prices); // [100, 200, 300, 400, 500]
```

### コールバック関数の引数

```javascript
const fruits = ["りんご", "バナナ", "みかん"];

// コールバック関数は3つの引数を受け取れる
fruits.map((value, index, array) => {
  console.log(`${index}: ${value}（全${array.length}件中）`);
  return value;
});
// 0: りんご（全3件中）
// 1: バナナ（全3件中）
// 2: みかん（全3件中）
```

### 実用例：オブジェクトの配列を変換

```javascript
const users = [
  { name: "田中", age: 25 },
  { name: "佐藤", age: 30 },
  { name: "鈴木", age: 28 },
];

// 名前だけの配列を作る
const names = users.map((user) => user.name);
console.log(names); // ["田中", "佐藤", "鈴木"]

// 表示用の文字列に変換
const labels = users.map((user) => `${user.name}（${user.age}歳）`);
console.log(labels); // ["田中（25歳）", "佐藤（30歳）", "鈴木（28歳）"]
```

---

## 3. filter - 条件で絞り込む

`filter` は条件に合う要素だけを集めて、**新しい配列**を返します。

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 偶数だけ取り出す
const evens = numbers.filter((num) => num % 2 === 0);
console.log(evens); // [2, 4, 6, 8, 10]

// 5以上の数だけ取り出す
const bigNumbers = numbers.filter((num) => num >= 5);
console.log(bigNumbers); // [5, 6, 7, 8, 9, 10]
```

**ポイント**: コールバックが `true` を返した要素が残ります。

### 実用例：商品の絞り込み

```javascript
const products = [
  { name: "ノートPC", price: 80000, inStock: true },
  { name: "マウス", price: 3000, inStock: true },
  { name: "キーボード", price: 12000, inStock: false },
  { name: "モニター", price: 45000, inStock: true },
];

// 在庫ありの商品だけ
const available = products.filter((p) => p.inStock);
console.log(available);
// [{ name: "ノートPC", ... }, { name: "マウス", ... }, { name: "モニター", ... }]

// 10000円以上の商品だけ
const expensive = products.filter((p) => p.price >= 10000);
console.log(expensive);
// [{ name: "ノートPC", ... }, { name: "キーボード", ... }, { name: "モニター", ... }]
```

---

## 4. reduce - 配列を1つの値にまとめる

`reduce` は配列の要素を順番に処理して、**1つの値**にまとめます。

```javascript
const numbers = [1, 2, 3, 4, 5];

// 合計を計算する
const sum = numbers.reduce((accumulator, current) => {
  console.log(`accumulator: ${accumulator}, current: ${current}`);
  return accumulator + current;
}, 0); // ← 初期値は 0

// accumulator: 0, current: 1  → 0 + 1 = 1
// accumulator: 1, current: 2  → 1 + 2 = 3
// accumulator: 3, current: 3  → 3 + 3 = 6
// accumulator: 6, current: 4  → 6 + 4 = 10
// accumulator: 10, current: 5 → 10 + 5 = 15

console.log(sum); // 15
```

### reduce の仕組み

- `accumulator`（アキュムレーター）: これまでの計算結果を保持する変数
- `current`: 現在処理中の要素
- 第2引数の `0` が accumulator の初期値

### 実用例：集計

```javascript
const scores = [80, 92, 75, 88, 95];

// 合計
const total = scores.reduce((acc, score) => acc + score, 0);
console.log(`合計: ${total}`); // 合計: 430

// 平均
const average = total / scores.length;
console.log(`平均: ${average}`); // 平均: 86

// 最大値
const max = scores.reduce((acc, score) => (score > acc ? score : acc), scores[0]);
console.log(`最高点: ${max}`); // 最高点: 95
```

### 実用例：オブジェクトへの変換

```javascript
const fruits = ["りんご", "バナナ", "りんご", "みかん", "バナナ", "りんご"];

// 各果物の出現回数をカウント
const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});

console.log(count); // { りんご: 3, バナナ: 2, みかん: 1 }
```

---

## 5. find / findIndex - 条件に合う最初の要素

```javascript
const users = [
  { id: 1, name: "田中", role: "admin" },
  { id: 2, name: "佐藤", role: "user" },
  { id: 3, name: "鈴木", role: "user" },
];

// 条件に合う最初の要素を返す
const admin = users.find((user) => user.role === "admin");
console.log(admin); // { id: 1, name: "田中", role: "admin" }

// 見つからない場合は undefined
const manager = users.find((user) => user.role === "manager");
console.log(manager); // undefined

// インデックスが欲しい場合は findIndex
const index = users.findIndex((user) => user.name === "鈴木");
console.log(index); // 2
```

**filter との違い**: `filter` は条件に合う**すべて**の要素を返し、`find` は**最初の1つ**だけを返します。

---

## 6. some / every - 条件チェック

```javascript
const numbers = [1, 2, 3, 4, 5];

// some: 1つでも条件に合えば true
const hasEven = numbers.some((num) => num % 2 === 0);
console.log(hasEven); // true（2, 4がある）

// every: すべてが条件に合えば true
const allPositive = numbers.every((num) => num > 0);
console.log(allPositive); // true（全部正の数）

const allEven = numbers.every((num) => num % 2 === 0);
console.log(allEven); // false（奇数もある）
```

### 実用例：バリデーション

```javascript
const formFields = [
  { name: "名前", value: "田中太郎" },
  { name: "メール", value: "tanaka@example.com" },
  { name: "電話", value: "" },
];

// すべてのフィールドが入力されているか？
const allFilled = formFields.every((field) => field.value !== "");
console.log(allFilled); // false（電話が空）

// 未入力のフィールドがあるか？
const hasEmpty = formFields.some((field) => field.value === "");
console.log(hasEmpty); // true
```

---

## 7. メソッドチェーン

高階関数は**メソッドチェーン**で連結できます。これが強力です。

```javascript
const products = [
  { name: "ノートPC", price: 80000, category: "PC" },
  { name: "マウス", price: 3000, category: "周辺機器" },
  { name: "キーボード", price: 12000, category: "周辺機器" },
  { name: "モニター", price: 45000, category: "PC" },
  { name: "USBケーブル", price: 500, category: "周辺機器" },
];

// PC カテゴリの商品名だけを取り出す
const pcNames = products
  .filter((p) => p.category === "PC")   // PCだけ絞り込み
  .map((p) => p.name);                  // 名前だけ取り出す

console.log(pcNames); // ["ノートPC", "モニター"]

// 10000円以上の商品の合計金額
const totalExpensive = products
  .filter((p) => p.price >= 10000)      // 10000円以上を絞り込み
  .reduce((acc, p) => acc + p.price, 0); // 合計を計算

console.log(totalExpensive); // 137000
```

### メソッドチェーンのコツ
- 各ステップが何をしているかコメントを書くと読みやすい
- `filter` → `map` → `reduce` の順番が多いパターン
- 途中で `console.log` を挟んでデバッグできる

---

# 演習パート

## 演習: 商品リストの処理

商品リスト（配列）を使って、以下の処理を行ってください。

1. **filter**: 1000円以上の商品だけ抽出する
2. **map**: 税込価格（10%）に変換する
3. **reduce**: 合計金額を計算する
4. **find**: 特定の商品を名前で検索する
5. **メソッドチェーン**: 1〜3を1つのチェーンで書く

### ファイルパス
- 演習: `exercises/exercise1.js`
- 解答: `exercises/answer1.js`

### ヒント

<details>
<summary>ヒント1: filter の条件</summary>

`filter` のコールバックで `product.price >= 1000` を返します。

</details>

<details>
<summary>ヒント2: map での変換</summary>

スプレッド構文やオブジェクトのコピーは不要です。
新しいオブジェクトを返しましょう: `{ ...product, price: product.price * 1.1 }`
（スプレッド構文は Day 12 で学びますが、ここでは「元のオブジェクトをコピーして price だけ変える」と理解してください）

</details>

<details>
<summary>ヒント3: reduce の初期値</summary>

合計金額の初期値は `0` です。
`reduce((acc, product) => acc + product.price, 0)` の形です。

</details>

---

# クイズ

## Q1: map メソッドについて正しいものは？

A) 元の配列を直接変更する
B) 新しい配列を返し、元の配列は変わらない
C) 条件に合う要素だけを返す
D) 配列を1つの値にまとめる

<details>
<summary>答え</summary>

**B) 新しい配列を返し、元の配列は変わらない**

map は各要素を変換した新しい配列を返します。元の配列には影響しません。
C は filter、D は reduce の説明です。

</details>

## Q2: 次のコードの結果は？

```javascript
const nums = [10, 20, 30];
const result = nums.reduce((acc, n) => acc + n, 100);
console.log(result);
```

A) 60
B) 160
C) 100
D) エラー

<details>
<summary>答え</summary>

**B) 160**

初期値が 100 なので、100 + 10 + 20 + 30 = 160 です。
初期値を忘れずに確認しましょう。

</details>

## Q3: filter と find の違いは？

A) filter は数値専用、find は文字列専用
B) filter は配列を返し、find は要素を1つだけ返す
C) filter は最初の1つを返し、find はすべてを返す
D) 違いはない

<details>
<summary>答え</summary>

**B) filter は配列を返し、find は要素を1つだけ返す**

filter は条件に合うすべての要素を配列で返します。
find は条件に合う最初の要素を1つだけ返します（見つからなければ undefined）。

</details>

---

# まとめ

## 今日学んだこと
- **高階関数**: 関数を引数として受け取る関数
- **map**: 配列の各要素を変換して新しい配列を作る
- **filter**: 条件に合う要素だけを抽出する
- **reduce**: 配列を1つの値にまとめる（合計、カウント、変換など）
- **find / findIndex**: 条件に合う最初の要素（またはインデックス）を返す
- **some / every**: 条件を満たす要素があるか・すべて満たすかをチェック
- **メソッドチェーン**: 複数のメソッドを連結して、データ処理のパイプラインを作る

## 次回予告
Day 12 では**分割代入とスプレッド構文**を学びます。オブジェクトや配列から値を取り出す便利な書き方と、データのコピー・マージの方法を身につけましょう。
