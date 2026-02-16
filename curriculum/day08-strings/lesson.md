---
day: 8
title: "文字列操作"
prev: day07-objects
next: day09-scope-closures
estimated_minutes: 10
prerequisites: "変数、データ型、条件分岐、ループ、関数、配列、オブジェクト"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、JavaScriptの文字列操作メソッドを教える。

## 対話の流れ
1. 「プログラムでは文字列を加工する場面がとても多い」と導入する（例：ユーザー入力のバリデーション、表示のフォーマット）
2. テンプレートリテラルを教える（Day 2で軽く触れているなら復習として）
3. 文字列の基本プロパティ・メソッドを一つずつ紹介する
4. 実用的な組み合わせ例を示す
5. 演習に誘導する

## 重点ポイント
- テンプレートリテラルは文字列連結よりも読みやすいことを強調する
- 文字列は「イミュータブル（不変）」であり、メソッドは新しい文字列を返すことを教える
- split と join の組み合わせが強力であることを示す

## 注意点
- 正規表現は使わない（replaceの引数は文字列のみ）
- 文字列のイミュータブル性を最初に説明しておく（元の文字列は変わらない）
- 学習者がメソッドの戻り値を変数に入れ忘れるミスに注意する

---

# 理解パート

## テンプレートリテラル

バッククォート（`` ` ``）で囲むと、変数や式を `${ }` で埋め込める文字列が作れます。

```javascript
const name = "太郎";
const age = 25;

// 従来の文字列連結
const msg1 = "私は" + name + "です。" + age + "歳です。";

// テンプレートリテラル（こちらが読みやすい！）
const msg2 = `私は${name}です。${age}歳です。`;

console.log(msg1); // 私は太郎です。25歳です。
console.log(msg2); // 私は太郎です。25歳です。

// 式も埋め込める
console.log(`来年は${age + 1}歳です。`); // 来年は26歳です。

// 複数行もOK
const multiLine = `1行目
2行目
3行目`;
console.log(multiLine);
```

## 文字列は「イミュータブル（不変）」

重要なポイント：文字列メソッドは**元の文字列を変更せず、新しい文字列を返します**。

```javascript
const original = "Hello";
original.toUpperCase(); // 元の文字列は変わらない！
console.log(original);  // "Hello"（そのまま）

// 新しい文字列を変数に入れる必要がある
const upper = original.toUpperCase();
console.log(upper); // "HELLO"
```

## 主要な文字列メソッド

### length（プロパティ）

```javascript
const text = "JavaScript";
console.log(text.length); // 10
```

### toUpperCase() / toLowerCase()

```javascript
const word = "Hello World";
console.log(word.toUpperCase()); // "HELLO WORLD"
console.log(word.toLowerCase()); // "hello world"
```

### slice(開始, 終了)

文字列の一部を切り出します。終了位置の文字は含まれません。

```javascript
const str = "JavaScript";
console.log(str.slice(0, 4));  // "Java"
console.log(str.slice(4));     // "Script"（終了省略で末尾まで）
console.log(str.slice(-6));    // "Script"（マイナスは末尾から数える）
```

### includes(検索文字列)

文字列が含まれるかチェック（true/false）。

```javascript
const sentence = "今日はいい天気です";
console.log(sentence.includes("天気"));  // true
console.log(sentence.includes("雨"));    // false
```

### indexOf(検索文字列)

文字列が見つかった位置を返す。見つからなければ -1。

```javascript
const text = "abcdefg";
console.log(text.indexOf("cd"));  // 2
console.log(text.indexOf("xyz")); // -1
```

### replace(検索, 置換)

最初に見つかった部分を置換した新しい文字列を返す。

```javascript
const greeting = "Hello, World!";
const newGreeting = greeting.replace("World", "JavaScript");
console.log(newGreeting); // "Hello, JavaScript!"
console.log(greeting);    // "Hello, World!"（元は変わらない）
```

### trim()

文字列の前後の空白を除去する。

```javascript
const messy = "   こんにちは   ";
console.log(messy.trim());      // "こんにちは"
console.log(messy.trimStart()); // "こんにちは   "
console.log(messy.trimEnd());   // "   こんにちは"
```

### split(区切り文字) と join(結合文字)

split は文字列を配列に分割し、join は配列を文字列に結合します。

```javascript
// split: 文字列 → 配列
const csv = "りんご,バナナ,みかん";
const fruits = csv.split(",");
console.log(fruits); // ["りんご", "バナナ", "みかん"]

// join: 配列 → 文字列
const result = fruits.join(" / ");
console.log(result); // "りんご / バナナ / みかん"

// 組み合わせ例：単語を逆順にする
const sentence = "I love JavaScript";
const reversed = sentence.split(" ").reverse().join(" ");
console.log(reversed); // "JavaScript love I"
```

---

# 演習パート

## 演習: メールアドレスのバリデーション

メールアドレスの簡易的なバリデーション（検証）を行うプログラムを作りましょう。

以下の関数を実装してください。

1. **isNotEmpty(email)** - 空文字でないことを確認する（true/false）
2. **hasAtSign(email)** - @ が含まれることを確認する（true/false）
3. **hasNoSpaces(email)** - 空白が含まれないことを確認する（true/false）
4. **hasDomain(email)** - @ の後にドット(.)があることを確認する（true/false）
5. **validateEmail(email)** - 上記の全チェックを実行し、結果をまとめて表示する
6. **formatEmail(email)** - 前後の空白を取り除き、小文字に変換して返す

### ファイルパス
- 演習ファイル: `exercises/exercise1.js`
- 解答ファイル: `exercises/answer1.js`

### ヒント
- `includes()` で @ や空白の有無をチェックできる
- `trim()` で前後の空白を除去できる
- `toLowerCase()` で小文字に変換できる
- `indexOf()` や `split()` で @ の位置やドメイン部分を取り出せる

---

# クイズ

## Q1. テンプレートリテラルについて
```javascript
const x = 5;
const y = 3;
console.log(`${x} + ${y} = ${x + y}`);
```
何が表示される？

- a) ${x} + ${y} = ${x + y}
- b) 5 + 3 = 53
- c) 5 + 3 = 8
- d) エラーになる

**答え: c) 5 + 3 = 8**（テンプレートリテラル内の${x+y}は式として評価され、5+3=8になる）

## Q2. 文字列のイミュータブル性
```javascript
const str = "hello";
str.toUpperCase();
console.log(str);
```
何が表示される？

- a) "HELLO"
- b) "hello"
- c) "Hello"
- d) undefined

**答え: b) "hello"**（toUpperCaseは新しい文字列を返すが、元のstrは変わらない。結果を変数に代入していないので、元のまま）

## Q3. split と join
```javascript
const data = "a-b-c-d";
const result = data.split("-").join("/");
console.log(result);
```
何が表示される？

- a) "a-b-c-d"
- b) "a/b/c/d"
- c) ["a", "b", "c", "d"]
- d) "abcd"

**答え: b) "a/b/c/d"**（split("-")で["a","b","c","d"]に分割し、join("/")で"a/b/c/d"に結合）

---

# まとめ

## 今日学んだこと
- **テンプレートリテラル** `` ` `` で変数や式を埋め込んだ文字列が作れる
- 文字列は**イミュータブル**（メソッドは新しい文字列を返す）
- 大文字・小文字変換: `toUpperCase()` / `toLowerCase()`
- 切り出し: `slice()`
- 検索: `includes()`, `indexOf()`
- 置換: `replace()`
- 空白除去: `trim()`
- 分割・結合: `split()` / `join()`

## 次回予告
次回（Day 9）では**スコープとクロージャ**を学びます。変数がどの範囲で使えるのか、そしてクロージャという強力なテクニックを理解しましょう。
