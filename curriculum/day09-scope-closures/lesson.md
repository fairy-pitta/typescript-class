---
day: 9
title: "スコープとクロージャ"
prev: day08-strings
next: day10-js-review
estimated_minutes: 10
prerequisites: "変数、データ型、条件分岐、ループ、関数、配列、オブジェクト、文字列操作"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、スコープとクロージャの概念を教える。

## 対話の流れ
1. 「変数はどこからでもアクセスできるわけではない」と導入する
2. ブロックスコープの概念を if 文や for 文で実演する
3. var vs let の違いを説明する（varは避けるべき理由）
4. 関数スコープを教える
5. クロージャの概念を段階的に導入する（関数が外側の変数を覚えている）
6. 実用例としてカウンターを示す
7. 演習に誘導する

## 重点ポイント
- let/const はブロックスコープ、var は関数スコープであることを明確にする
- クロージャは「関数が作られた環境を覚えている仕組み」と説明する
- クロージャの実用性（データの隠蔽、状態の保持）を具体例で示す

## 注意点
- クロージャは初学者にとって難しい概念なので、焦らず段階的に説明する
- 「なぜクロージャが便利なのか」を実用例で示さないと、抽象的すぎて理解されない
- var の問題点は示すが、深追いしない（学習者は let/const を使えばよい）

---

# 理解パート

## スコープとは？

スコープ（scope）とは、変数が**アクセスできる範囲**のことです。変数はどこからでも使えるわけではなく、宣言した場所によってアクセスできる範囲が決まります。

### ブロックスコープ（let / const）

`let` と `const` で宣言した変数は、`{ }` ブロックの中でだけ有効です。

```javascript
if (true) {
  let message = "ブロックの中";
  console.log(message); // "ブロックの中"（OK）
}
// console.log(message); // エラー！ブロックの外からはアクセスできない

for (let i = 0; i < 3; i++) {
  console.log(i); // 0, 1, 2（OK）
}
// console.log(i); // エラー！ forブロックの外からはアクセスできない
```

### var の問題点

`var` はブロックスコープを持たず、関数スコープです。これが予期しないバグの原因になることがあります。

```javascript
// var はブロックスコープを無視する
if (true) {
  var leaked = "漏れ出す";
}
console.log(leaked); // "漏れ出す"（ブロックの外でもアクセスできてしまう！）

// for ループでの var の問題
for (var j = 0; j < 3; j++) {
  // 処理
}
console.log(j); // 3（ループの外でもアクセスできてしまう！）
```

**結論: var は使わず、常に let または const を使いましょう。**

### 関数スコープ

関数の中で宣言した変数は、その関数の中でだけ有効です。これは let/const/var すべてに共通です。

```javascript
function greet() {
  const greeting = "こんにちは";
  console.log(greeting); // "こんにちは"（OK）
}

greet();
// console.log(greeting); // エラー！関数の外からはアクセスできない
```

### スコープのネスト

内側のスコープから外側のスコープの変数にはアクセスできます。逆はできません。

```javascript
const outer = "外側";

function example() {
  const inner = "内側";
  console.log(outer); // "外側"（外側の変数にアクセスできる）
  console.log(inner); // "内側"（自分のスコープの変数）
}

example();
// console.log(inner); // エラー！内側の変数には外からアクセスできない
```

## クロージャとは？

クロージャ（Closure）とは、**関数が作られた環境（スコープ）を覚えている仕組み**のことです。

### 段階1: 関数を返す関数

```javascript
function createGreeter(name) {
  // この関数は inner 関数を返す
  function inner() {
    console.log(`こんにちは、${name}さん！`);
  }
  return inner;
}

const greetTaro = createGreeter("太郎");
const greetHanako = createGreeter("花子");

// createGreeter の実行はもう終わっているのに...
greetTaro();   // "こんにちは、太郎さん！"  ← name を覚えている！
greetHanako(); // "こんにちは、花子さん！"  ← name を覚えている！
```

`createGreeter` の実行は終わっていますが、返された関数は `name` の値を覚えています。これがクロージャです。

### 段階2: クロージャでカウンターを作る

```javascript
function createCounter() {
  let count = 0; // この変数はクロージャによって保持される

  return {
    increment: function() {
      count++;
      console.log(`カウント: ${count}`);
    },
    decrement: function() {
      count--;
      console.log(`カウント: ${count}`);
    },
    getCount: function() {
      return count;
    }
  };
}

const counter = createCounter();
counter.increment(); // カウント: 1
counter.increment(); // カウント: 2
counter.increment(); // カウント: 3
counter.decrement(); // カウント: 2
console.log(counter.getCount()); // 2

// count には直接アクセスできない（データの隠蔽）
// console.log(count); // エラー！
```

### クロージャのメリット

1. **データの隠蔽**: `count` 変数に外部から直接アクセスできない
2. **状態の保持**: 関数が呼ばれるたびに前の値を覚えている
3. **独立したインスタンス**: 複数のカウンターを独立して作れる

```javascript
// 独立したカウンターを複数作れる
const counterA = createCounter();
const counterB = createCounter();

counterA.increment(); // カウント: 1
counterA.increment(); // カウント: 2
counterB.increment(); // カウント: 1（Aとは独立！）
```

---

# 演習パート

## 演習: クロージャでカウンターを作る

クロージャを使ったカウンターを作りましょう。以下の機能を実装してください。

**createCounter(initialValue)** 関数を作る。引数で初期値を受け取り、以下のメソッドを持つオブジェクトを返す:

1. **increment()** - カウントを1増やし、現在のカウントを表示する
2. **decrement()** - カウントを1減らし、現在のカウントを表示する
3. **reset()** - カウントを初期値に戻し、「リセットしました」と表示する
4. **getCount()** - 現在のカウントを返す（表示はしない）

### ファイルパス
- 演習ファイル: `exercises/exercise1.js`
- 解答ファイル: `exercises/answer1.js`

### ヒント
- `createCounter` の中で `let count = initialValue` のように変数を用意する
- 返すオブジェクトの各メソッドからこの `count` 変数にアクセスする（これがクロージャ）
- `reset` では初期値に戻す必要があるので、初期値も覚えておく必要がある

---

# クイズ

## Q1. ブロックスコープについて
```javascript
if (true) {
  let a = 10;
  var b = 20;
}
console.log(b);
```
何が表示される？

- a) 10
- b) 20
- c) undefined
- d) エラーになる

**答え: b) 20**（var はブロックスコープを持たないので、if ブロックの外でもアクセスできる）

## Q2. クロージャについて
```javascript
function makeAdder(x) {
  return function(y) {
    return x + y;
  };
}

const add5 = makeAdder(5);
console.log(add5(3));
```
何が表示される？

- a) 3
- b) 5
- c) 8
- d) NaN

**答え: c) 8**（makeAdder(5)で返された関数はx=5を覚えている。add5(3)でy=3が渡され、5+3=8）

## Q3. スコープのネストについて
```javascript
let x = "外側";

function test() {
  let x = "内側";
  console.log(x);
}

test();
console.log(x);
```
何が表示される？

- a) "外側" → "外側"
- b) "内側" → "内側"
- c) "内側" → "外側"
- d) エラーになる

**答え: c) "内側" → "外側"**（関数内のxは別の変数。関数内では"内側"が、関数外では元の"外側"が参照される）

---

# まとめ

## 今日学んだこと
- **スコープ** は変数がアクセスできる範囲のこと
- `let`/`const` は **ブロックスコープ**（`{}` の中だけ）
- `var` は **関数スコープ**（ブロックを無視する → 使わないこと）
- 内側のスコープから外側の変数にはアクセスできるが、逆はできない
- **クロージャ** は関数が作られた環境を覚えている仕組み
- クロージャで**データの隠蔽**と**状態の保持**ができる

## 次回予告
次回（Day 10）は**JavaScript基礎まとめ演習**です。Day 1〜9で学んだ知識を総動員して、「簡易住所録」のミニプロジェクトに挑戦しましょう。
