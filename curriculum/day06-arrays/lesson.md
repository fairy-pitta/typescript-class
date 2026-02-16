---
day: 6
title: "配列"
prev: day05-functions
next: day07-objects
estimated_minutes: 10
prerequisites: "変数、データ型、条件分岐、ループ、関数の基本"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、JavaScriptの配列を教える。

## 対話の流れ
1. まず「複数のデータをまとめて扱いたい場面」を想像させる（例：買い物リスト、生徒の名前一覧）
2. 配列リテラルの作り方を教え、インデックスアクセスを実演する
3. 配列の主要メソッド（push/pop/shift/unshift）を一つずつ紹介する
4. lengthプロパティの使い方を教える
5. map/filter/forEachを軽く紹介する（深入りはDay 11で行う）
6. 演習に誘導する

## 重点ポイント
- インデックスは0から始まることを強調する
- 配列は「順序のあるデータの集まり」であることを意識させる
- push/popは末尾操作、shift/unshiftは先頭操作であることを明確にする

## 注意点
- 配列のコピーや参照の問題はここでは深入りしない
- map/filter/forEachはDay 11で詳しく扱うため、ここでは「こういうものがある」程度に留める
- 学習者がインデックスを1から数えてしまう間違いに注意する

---

# 理解パート

## 配列とは？

配列（Array）は、複数の値を一つの変数にまとめて格納できるデータ構造です。順番（インデックス）が付いています。

### 配列の作り方

```javascript
// 配列リテラルで作成（最もよく使う方法）
const fruits = ["りんご", "バナナ", "みかん"];

// 空の配列を作る
const emptyList = [];

// いろいろな型を混ぜることもできる（ただし実務ではあまりやらない）
const mixed = [1, "hello", true, null];
```

### インデックスアクセス

配列の各要素には「インデックス」（番号）でアクセスします。**インデックスは0から始まる**ことに注意してください。

```javascript
const colors = ["赤", "青", "緑", "黄"];

console.log(colors[0]); // "赤"（最初の要素）
console.log(colors[1]); // "青"（2番目の要素）
console.log(colors[3]); // "黄"（4番目の要素）
console.log(colors[4]); // undefined（存在しない）

// 値の上書き
colors[1] = "水色";
console.log(colors); // ["赤", "水色", "緑", "黄"]
```

### lengthプロパティ

```javascript
const animals = ["犬", "猫", "うさぎ"];
console.log(animals.length); // 3

// 最後の要素にアクセスするテクニック
console.log(animals[animals.length - 1]); // "うさぎ"
```

## 配列の主要メソッド

### push / pop（末尾の操作）

```javascript
const stack = [1, 2, 3];

// push: 末尾に追加
stack.push(4);
console.log(stack); // [1, 2, 3, 4]

// pop: 末尾から取り出す（削除して返す）
const last = stack.pop();
console.log(last);  // 4
console.log(stack); // [1, 2, 3]
```

### unshift / shift（先頭の操作）

```javascript
const queue = ["B", "C"];

// unshift: 先頭に追加
queue.unshift("A");
console.log(queue); // ["A", "B", "C"]

// shift: 先頭から取り出す（削除して返す）
const first = queue.shift();
console.log(first); // "A"
console.log(queue); // ["B", "C"]
```

### まとめ表

| メソッド | 位置 | 操作 |
|---------|------|------|
| push    | 末尾 | 追加 |
| pop     | 末尾 | 削除 |
| unshift | 先頭 | 追加 |
| shift   | 先頭 | 削除 |

## map / filter / forEach の紹介

これらは配列の各要素に対して処理を行う強力なメソッドです。Day 11で詳しく学びますが、ここでは雰囲気だけ掴みましょう。

### forEach: 各要素に対して処理を実行

```javascript
const names = ["太郎", "花子", "次郎"];

names.forEach(function(name) {
  console.log("こんにちは、" + name + "さん！");
});
// こんにちは、太郎さん！
// こんにちは、花子さん！
// こんにちは、次郎さん！
```

### map: 各要素を変換して新しい配列を作る

```javascript
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(function(num) {
  return num * 2;
});
console.log(doubled); // [2, 4, 6, 8, 10]
```

### filter: 条件に合う要素だけを集めた新しい配列を作る

```javascript
const scores = [45, 80, 65, 90, 30, 75];
const passed = scores.filter(function(score) {
  return score >= 60;
});
console.log(passed); // [80, 65, 90, 75]
```

---

# 演習パート

## 演習: 買い物リスト管理

買い物リストを配列で管理するプログラムを作りましょう。以下の機能を実装してください。

1. **addItem(list, item)** - リストの末尾にアイテムを追加する
2. **removeLastItem(list)** - リストの末尾からアイテムを削除する
3. **removeFirstItem(list)** - リストの先頭からアイテムを削除する
4. **getItemCount(list)** - リストのアイテム数を返す
5. **showList(list)** - リストの中身を「1. りんご」「2. バナナ」のように番号付きで表示する
6. **hasItem(list, item)** - リストに指定したアイテムがあるかを true/false で返す

### ファイルパス
- 演習ファイル: `exercises/exercise1.js`
- 解答ファイル: `exercises/answer1.js`

### ヒント
- push / pop / shift を使い分けよう
- lengthプロパティでアイテム数が取れる
- forEachかforループで番号付き表示ができる
- 配列に特定の要素があるかは、forループで探すか、includes() メソッドが使える

---

# クイズ

## Q1. 配列のインデックスについて
```javascript
const arr = ["A", "B", "C", "D"];
console.log(arr[2]);
```
何が表示される？

- a) "B"
- b) "C"
- c) "D"
- d) undefined

**答え: b) "C"**（インデックスは0から始まるので、arr[2]は3番目の要素）

## Q2. push と pop について
```javascript
const nums = [10, 20, 30];
nums.push(40);
nums.pop();
nums.pop();
console.log(nums);
```
何が表示される？

- a) [10, 20, 30, 40]
- b) [10, 20, 30]
- c) [10, 20]
- d) [10]

**答え: c) [10, 20]**（push(40)で[10,20,30,40]、pop()で[10,20,30]、pop()で[10,20]）

## Q3. length プロパティについて
```javascript
const list = [];
list.push("a");
list.push("b");
list.push("c");
list.shift();
console.log(list.length);
```
何が表示される？

- a) 1
- b) 2
- c) 3
- d) 4

**答え: b) 2**（pushで3つ追加し、shiftで先頭を1つ削除。残りは["b", "c"]で長さ2）

---

# まとめ

## 今日学んだこと
- 配列リテラル `[]` で複数の値をまとめて管理できる
- インデックスは **0** から始まる
- `push`/`pop` は末尾、`shift`/`unshift` は先頭の操作
- `length` で配列の要素数を取得できる
- `forEach`、`map`、`filter` で配列の各要素を処理できる（詳細はDay 11）

## 次回予告
次回（Day 7）では**オブジェクト**を学びます。配列が「順番付きのデータの集まり」なら、オブジェクトは「名前付きのデータの集まり」です。キーと値のペアでデータを管理する方法を身につけましょう。
