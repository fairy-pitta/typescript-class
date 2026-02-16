---
day: 5
title: "関数の基本"
prev: "day04-loops"
next: "day06-arrays"
estimated_minutes: 60
prerequisites: ["day01-variables", "day02-data-types", "day03-operators-conditions", "day04-loops"]
---

# Day 5: 関数の基本

<!-- CLAUDE_INSTRUCTIONS
このレッスンを教える際の指針：
1. 関数は「処理をまとめた再利用可能な部品」として教える
2. 「料理のレシピ」に例える：材料（引数）を入れると料理（戻り値）が出てくる
3. function 宣言から始め、アロー関数は「短く書ける別の書き方」として後から紹介する
4. 引数と戻り値の概念は、入力と出力の関係として図解的に説明する
5. return の有無で「値を返す関数」と「処理だけする関数」の違いを明確にする
6. デフォルト引数は「引数を省略したときの初期値」として実用例で教える
7. 演習では段階的に（引数なし→引数あり→戻り値あり→アロー関数）と進める
8. Day 3 の成績判定を関数化させると「なぜ関数が便利か」が実感できる
-->

## 理解パート

### 関数とは？

**関数**とは、一連の処理をまとめて名前をつけたものです。
一度作れば何度でも呼び出して使えます。

**関数のイメージ：**
- 材料（引数）を入れると → 調理（処理）されて → 料理（戻り値）が出てくる

### function 宣言

最も基本的な関数の作り方です。

```javascript
// 関数の定義
function greet() {
  console.log("こんにちは！");
}

// 関数の呼び出し（何度でも使える）
greet(); // こんにちは！
greet(); // こんにちは！
```

### 引数（パラメータ）

関数に外からデータを渡すことができます。

```javascript
// 引数が1つ
function greetPerson(name) {
  console.log(`こんにちは、${name}さん！`);
}

greetPerson("太郎");   // こんにちは、太郎さん！
greetPerson("花子");   // こんにちは、花子さん！

// 引数が複数
function introduce(name, age) {
  console.log(`${name}さんは${age}歳です。`);
}

introduce("太郎", 25);  // 太郎さんは25歳です。
introduce("花子", 30);  // 花子さんは30歳です。
```

### 戻り値（return）

関数から結果を返すには `return` を使います。

```javascript
// 足し算をして結果を返す関数
function add(a, b) {
  return a + b;
}

const result = add(3, 5);
console.log(result); // 8

// return で返した値は変数に入れたり、別の計算に使える
console.log(add(10, 20) + add(30, 40)); // 30 + 70 = 100
```

**重要なポイント：**
- `return` を実行すると、そこで関数の処理が終了する
- `return` がない関数は `undefined` を返す

```javascript
function checkAge(age) {
  if (age < 0) {
    return "エラー：年齢は正の数にしてください";
    // ↓ return の後のコードは実行されない
    console.log("この行は実行されません");
  }
  return `${age}歳ですね`;
}

console.log(checkAge(25));  // "25歳ですね"
console.log(checkAge(-5));  // "エラー：年齢は正の数にしてください"
```

### アロー関数（=>）

ES6で追加された、関数を短く書ける構文です。

```javascript
// function 宣言
function add(a, b) {
  return a + b;
}

// アロー関数（同じ意味）
const add2 = (a, b) => {
  return a + b;
};

// さらに短く：処理が1行の場合は {} と return を省略できる
const add3 = (a, b) => a + b;

// 引数が1つの場合は () も省略できる
const double = x => x * 2;

console.log(add(3, 5));    // 8
console.log(add2(3, 5));   // 8
console.log(add3(3, 5));   // 8
console.log(double(4));    // 8
```

**使い分け：**
- 名前をつけて宣言する関数 → `function` 宣言
- 変数に入れる短い関数 → アロー関数
- どちらでも動きは（ほぼ）同じ

### デフォルト引数

引数が渡されなかったときの初期値を設定できます。

```javascript
// 税率のデフォルト値を 0.1（10%）に設定
function calculateTax(price, taxRate = 0.1) {
  return price * taxRate;
}

console.log(calculateTax(1000));       // 100（taxRate に 0.1 が使われる）
console.log(calculateTax(1000, 0.08)); // 80（taxRate に 0.08 を指定）

// 挨拶のデフォルト値
function greet(name, greeting = "こんにちは") {
  console.log(`${greeting}、${name}さん！`);
}

greet("太郎");               // こんにちは、太郎さん！
greet("太郎", "おはよう");   // おはよう、太郎さん！
```

### 関数を使うメリット

```javascript
// 関数なし：同じコードを何度も書く
console.log(`太郎さんの税込価格: ${1000 * 1.1}円`);
console.log(`花子さんの税込価格: ${2500 * 1.1}円`);
console.log(`次郎さんの税込価格: ${800 * 1.1}円`);

// 関数あり：1回書けば何度でも使える
function withTax(price) {
  return Math.round(price * 1.1);
}

console.log(`太郎さんの税込価格: ${withTax(1000)}円`); // 1100円
console.log(`花子さんの税込価格: ${withTax(2500)}円`); // 2750円
console.log(`次郎さんの税込価格: ${withTax(800)}円`);  // 880円

// 税率が変わっても関数を1箇所直すだけでOK！
```

---

## 演習パート

### 演習1: 便利な計算関数を作ろう

税込価格を計算する関数と、BMIを計算する関数を作りましょう！

**ファイル:** `exercises/exercise1.js`

**やること：**

**Part A: 税込価格を計算する関数**
1. `calculatePriceWithTax(price, taxRate)` という関数を作る
2. 税率のデフォルト値は `0.1`（10%）にする
3. 税込価格を返す（`price + price * taxRate` または `price * (1 + taxRate)`）
4. `Math.round()` で小数点以下を四捨五入する
5. いくつかの値で動作確認する

**Part B: BMIを計算する関数**
1. `calculateBMI(weight, height)` という関数を作る
2. BMI = 体重(kg) / 身長(m)の2乗
3. 計算結果を小数点第1位まで表示する（`toFixed(1)` を使う）
4. BMIの値から判定も返す（18.5未満: やせ型, 18.5-24.9: 普通, 25以上: 肥満気味）

**ヒント：**
- `Math.round(値)` で四捨五入
- 身長がcmで渡される場合は `height / 100` でメートルに変換
- `toFixed(1)` で小数点第1位まで表示（文字列になることに注意）
- アロー関数でも書いてみよう

**実行方法：**
```bash
node exercises/exercise1.js
```

---

## クイズ

### Q1: 次の関数の戻り値は何か？

```javascript
function mystery(x) {
  if (x > 10) {
    return "大きい";
  }
  console.log("小さい");
}

const result = mystery(5);
console.log(result);
```

- A) "大きい"
- B) "小さい"
- C) undefined
- D) "小さい" が表示された後、undefined が表示される

<details>
<summary>答え</summary>
D) "小さい" が表示された後、undefined が表示される

`x` が `5` なので `x > 10` は `false`。`return` は実行されず、`console.log("小さい")` が実行されます。関数に明示的な `return` がないため、`undefined` が返され、最後の `console.log(result)` で `undefined` が表示されます。
</details>

### Q2: アロー関数の正しい省略形はどれ？

```javascript
const double = function(x) {
  return x * 2;
};
```

- A) `const double = x -> x * 2;`
- B) `const double = x => x * 2;`
- C) `const double = (x) => { x * 2 };`
- D) `const double = => x * 2;`

<details>
<summary>答え</summary>
B) `const double = x => x * 2;`

アロー関数は `=>` を使います（`->` ではない）。引数が1つの場合は `()` を省略でき、処理が1行で return する場合は `{}` と `return` を省略できます。C は `{}` があるのに `return` がないため `undefined` を返してしまいます。
</details>

### Q3: デフォルト引数について正しいのはどれ？

```javascript
function greet(name, greeting = "こんにちは") {
  return `${greeting}、${name}さん！`;
}
```

- A) `greet("太郎")` はエラーになる
- B) `greet("太郎")` は `"こんにちは、太郎さん！"` を返す
- C) `greet("太郎", "おはよう")` は `"こんにちは、太郎さん！"` を返す
- D) デフォルト引数は最初の引数にしか使えない

<details>
<summary>答え</summary>
B) `greet("太郎")` は `"こんにちは、太郎さん！"` を返す

第2引数を省略すると、デフォルト値の `"こんにちは"` が使われます。`greet("太郎", "おはよう")` のように引数を渡すと、デフォルト値の代わりに渡した値が使われます。
</details>

---

## まとめ

### 今日学んだこと
- `function` キーワードで関数を定義する方法
- 引数（パラメータ）で関数にデータを渡す方法
- `return` で関数から値を返す方法
- アロー関数（`=>`）による短い書き方
- デフォルト引数で省略可能なパラメータを作る方法
- 関数を使うメリット（再利用性・保守性）

### 次回予告
**Day 6: 配列** では、複数のデータをまとめて管理する「配列」について学びます。ループと組み合わせることで、大量のデータを効率よく処理できるようになります！
