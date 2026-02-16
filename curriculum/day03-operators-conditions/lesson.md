---
day: 3
title: "演算子と条件分岐"
prev: "day02-data-types"
next: "day04-loops"
estimated_minutes: 60
prerequisites: ["day01-variables", "day02-data-types"]
---

# Day 3: 演算子と条件分岐

<!-- CLAUDE_INSTRUCTIONS
このレッスンを教える際の指針：
1. 演算子は「計算の道具」「比べる道具」「組み合わせる道具」の3カテゴリに分けて教える
2. === と == の違いは必ず実例で体験させる（"5" == 5 が true になる危険性）
3. if/else は「もし〜なら」「そうでなければ」と日本語対応で教える
4. 条件分岐のフローチャートを頭の中で描かせてからコードに落とす
5. 三項演算子は if/else の短縮形として、まず if/else で書いてから変換する手順を踏む
6. 演習では境界値（ちょうど80点のとき等）を必ずテストさせる
7. 論理演算子は「かつ（&&）」「または（||）」「ではない（!）」と日本語で対応付ける
-->

## 理解パート

### 算術演算子（計算の道具）

数値の計算に使う演算子です。

```javascript
const a = 10;
const b = 3;

console.log(a + b);  // 13（足し算）
console.log(a - b);  // 7（引き算）
console.log(a * b);  // 30（掛け算）
console.log(a / b);  // 3.333...（割り算）
console.log(a % b);  // 1（余り：10 ÷ 3 = 3 余り 1）

// ++ と -- （1ずつ増減）
let count = 0;
count++;              // count = 1（1増やす）
count--;              // count = 0（1減らす）

// 複合代入演算子
let total = 100;
total += 50;  // total = total + 50 → 150
total -= 30;  // total = total - 30 → 120
total *= 2;   // total = total * 2  → 240
```

> `%`（余り演算子）は「偶数・奇数の判定」や「FizzBuzz」でよく使います。

### 比較演算子（比べる道具）

2つの値を比べて、`true` か `false` を返します。

```javascript
const x = 10;

// 等しいかどうか
console.log(x === 10);  // true （厳密等価：型も値も同じ）
console.log(x === "10");// false（型が違う：number と string）
console.log(x == "10"); // true （緩い等価：型変換してから比較）※非推奨

// 等しくないかどうか
console.log(x !== 5);   // true
console.log(x !== 10);  // false

// 大小比較
console.log(x > 5);    // true （より大きい）
console.log(x < 5);    // false（より小さい）
console.log(x >= 10);  // true （以上）
console.log(x <= 9);   // false（以下）
```

**重要：`===` を使おう！**
- `===`（厳密等価）：型も値も一致するか比較する → **こちらを使う**
- `==`（緩い等価）：型変換してから比較する → **使わない方が安全**

### 論理演算子（組み合わせる道具）

複数の条件を組み合わせるときに使います。

```javascript
const age = 20;
const hasLicense = true;

// &&（AND：かつ）→ 両方 true なら true
console.log(age >= 18 && hasLicense); // true（18歳以上 かつ 免許あり）

// ||（OR：または）→ どちらか true なら true
console.log(age >= 65 || hasLicense); // true（65歳以上 または 免許あり）

// !（NOT：否定）→ true と false を逆にする
console.log(!hasLicense);             // false（免許ありの反対 → false）
```

### if / else（条件分岐）

「もし〜なら」「そうでなければ」で処理を分けます。

```javascript
const temperature = 35;

if (temperature >= 35) {
  console.log("猛暑です！水分をたくさん取りましょう。");
} else if (temperature >= 25) {
  console.log("暑いです。帽子をかぶりましょう。");
} else if (temperature >= 15) {
  console.log("過ごしやすい気温です。");
} else {
  console.log("寒いです。暖かい服を着ましょう。");
}
// 出力: 猛暑です！水分をたくさん取りましょう。
```

**ポイント：**
- `if` の後のカッコ `()` に条件を書く
- 条件が `true` なら `{}` の中が実行される
- `else if` で追加の条件を書ける
- `else` はどの条件にも当てはまらない場合
- **上から順番に評価**され、最初にマッチした1つだけが実行される

### 三項演算子

if/else をシンプルに1行で書ける短縮形です。

```javascript
const age = 20;

// if/else で書く場合
let message;
if (age >= 18) {
  message = "成人です";
} else {
  message = "未成年です";
}

// 三項演算子で書く場合（同じ意味）
const message2 = age >= 18 ? "成人です" : "未成年です";

console.log(message2); // "成人です"
```

**構文：** `条件 ? trueの場合の値 : falseの場合の値`

> 短くて便利ですが、複雑な条件のときは if/else の方が読みやすいです。

---

## 演習パート

### 演習1: 成績判定プログラム

テストの点数から成績（A/B/C/D）を判定するプログラムを作りましょう！

**ファイル:** `exercises/exercise1.js`

**やること：**
1. 点数を変数に格納する
2. if/else を使って以下の基準で成績を判定する
   - 90点以上 → A
   - 70点以上 → B
   - 50点以上 → C
   - 50点未満 → D
3. 判定結果を表示する
4. ボーナス：合格/不合格も判定する（50点以上が合格）

**ヒント：**
- `>=`（以上）を使う
- 上から順番に判定されるので、一番高い基準から書こう
- 三項演算子で合格/不合格を1行で書いてみよう

**実行方法：**
```bash
node exercises/exercise1.js
```

---

## クイズ

### Q1: `===` と `==` の違いは何か？

- A) 同じ意味で、どちらを使っても良い
- B) `===` は型も値も比較し、`==` は値のみ比較する
- C) `===` は数値比較、`==` は文字列比較に使う
- D) `==` は代入、`===` は比較に使う

<details>
<summary>答え</summary>
B) `===` は型も値も比較し、`==` は値のみ比較する

`===`（厳密等価）は型変換を行わず型と値の両方を比較します。`==`（緩い等価）は型変換を行ってから比較するため、`"5" == 5` が `true` になるなど予期しない結果を生むことがあります。常に `===` を使うことが推奨されます。
</details>

### Q2: 次のコードの出力は何か？

```javascript
const x = 15;
if (x > 20) {
  console.log("A");
} else if (x > 10) {
  console.log("B");
} else if (x > 5) {
  console.log("C");
} else {
  console.log("D");
}
```

- A) "A"
- B) "B"
- C) "B" と "C"
- D) "C"

<details>
<summary>答え</summary>
B) "B"

`x` は `15` なので、最初の条件 `x > 20` は `false`。次の `x > 10` は `true` なので `"B"` が表示されます。`x > 5` も `true` ですが、先にマッチした `else if` が実行されるため、`"C"` は表示されません。
</details>

### Q3: 次の三項演算子の結果は何か？

```javascript
const result = 10 % 2 === 0 ? "偶数" : "奇数";
console.log(result);
```

- A) "偶数"
- B) "奇数"
- C) 0
- D) true

<details>
<summary>答え</summary>
A) "偶数"

`10 % 2` は `0`（10を2で割った余り）です。`0 === 0` は `true` なので、三項演算子は `"偶数"` を返します。
</details>

---

## まとめ

### 今日学んだこと
- 算術演算子：`+`, `-`, `*`, `/`, `%`（余り）
- 比較演算子：`===`, `!==`, `>`, `<`, `>=`, `<=`
- 論理演算子：`&&`（かつ）, `||`（または）, `!`（否定）
- `if / else if / else` による条件分岐
- 三項演算子 `条件 ? 値A : 値B` による簡潔な条件式
- `===` を使う理由（`==` との違い）

### 次回予告
**Day 4: ループ** では、`for` 文や `while` 文を使って同じ処理を繰り返す方法を学びます。FizzBuzz問題にも挑戦します！
