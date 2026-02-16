---
day: 15
title: "エラーハンドリング"
prev: day14-async
next: day16-typescript-intro
estimated_minutes: 10
prerequisites: "関数（Day 5）、非同期処理（Day 14）"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、エラーハンドリング（try/catch/finally、throw、カスタムエラー）を学ぶ。

## 教え方の流れ
1. なぜエラーハンドリングが必要かを説明する（プログラムが止まる問題）
2. try/catch の基本構文を教える
3. throw で意図的にエラーを投げる方法を教える
4. Error オブジェクトのプロパティを紹介する
5. カスタムエラーの作り方を紹介する
6. 非同期処理での try/catch を教える
7. 演習でバリデーション関数を作らせる

## 重点ポイント
- try/catch はエラーが起きても「プログラムを止めない」ための仕組み
- throw は「意図的にエラーを起こす」（バリデーションなど）
- finally は「成功でも失敗でも必ず実行される」
- async/await のエラーハンドリングは try/catch が基本

## つまずきやすいポイントへの対処法
- 「try の中にすべてのコードを入れてしまう」→ エラーが起きうる部分だけ入れる
- 「catch のエラーオブジェクトの使い方がわからない」→ error.message を使う
- 「非同期のエラーが catch されない」→ await を使っているか確認

---

# 理解パート

## 1. エラーが起きるとどうなる？

エラーハンドリングがないと、エラーが起きた時点でプログラムが停止します。

```javascript
console.log("処理1");
console.log("処理2");

// ここでエラー！
const result = JSON.parse("これはJSONじゃない");

// これ以降は実行されない
console.log("処理3");
console.log("処理4");
```

```
出力:
処理1
処理2
SyntaxError: Unexpected token こ in JSON at position 0
（処理3、処理4は実行されない）
```

---

## 2. try/catch - エラーをキャッチする

`try/catch` を使うと、エラーが起きてもプログラムを止めずに処理できます。

```javascript
console.log("処理1");
console.log("処理2");

try {
  // エラーが起きる可能性のあるコード
  const result = JSON.parse("これはJSONじゃない");
  console.log(result); // ← エラーが起きたのでここは実行されない
} catch (error) {
  // エラーが起きた時に実行される
  console.log(`エラーが発生: ${error.message}`);
}

// try/catch のおかげで、ここまで処理が続く
console.log("処理3");
console.log("処理4");
```

```
出力:
処理1
処理2
エラーが発生: Unexpected token こ in JSON at position 0
処理3
処理4
```

---

## 3. Error オブジェクト

`catch` で受け取るエラーにはいくつかのプロパティがあります。

```javascript
try {
  const obj = undefined;
  obj.name; // undefined のプロパティにアクセス → エラー
} catch (error) {
  console.log(error.name);    // "TypeError"
  console.log(error.message); // "Cannot read properties of undefined (reading 'name')"
  console.log(error.stack);   // スタックトレース（エラーが起きた場所の情報）
}
```

### よくあるエラーの種類

| エラー名 | 説明 | 例 |
|----------|------|-----|
| SyntaxError | 構文エラー | `JSON.parse("abc")` |
| TypeError | 型エラー | `undefined.prop` |
| ReferenceError | 未定義の変数 | `console.log(x)` |
| RangeError | 範囲エラー | `new Array(-1)` |

---

## 4. finally - 必ず実行する

`finally` ブロックは、エラーの有無に関わらず**必ず実行**されます。

```javascript
function readFile(filename) {
  console.log(`ファイル「${filename}」を開きました`);

  try {
    if (filename === "error.txt") {
      throw new Error("ファイルが壊れています");
    }
    console.log("ファイルの内容を読み取りました");
    return "ファイルの内容";
  } catch (error) {
    console.log(`エラー: ${error.message}`);
    return null;
  } finally {
    // 成功でも失敗でも、必ずファイルを閉じる
    console.log(`ファイル「${filename}」を閉じました`);
  }
}

readFile("data.txt");
// ファイル「data.txt」を開きました
// ファイルの内容を読み取りました
// ファイル「data.txt」を閉じました

readFile("error.txt");
// ファイル「error.txt」を開きました
// エラー: ファイルが壊れています
// ファイル「error.txt」を閉じました
```

---

## 5. throw - 意図的にエラーを投げる

`throw` を使って、自分でエラーを発生させることができます。
バリデーション（入力値の検証）でよく使います。

```javascript
function divide(a, b) {
  if (b === 0) {
    throw new Error("0で割ることはできません");
  }
  return a / b;
}

try {
  console.log(divide(10, 2));  // 5
  console.log(divide(10, 0));  // ← ここでエラーが投げられる
} catch (error) {
  console.log(`エラー: ${error.message}`); // エラー: 0で割ることはできません
}
```

### バリデーション関数の例

```javascript
function validateAge(age) {
  if (typeof age !== "number") {
    throw new TypeError("年齢は数値で入力してください");
  }
  if (age < 0) {
    throw new RangeError("年齢は0以上で入力してください");
  }
  if (age > 150) {
    throw new RangeError("年齢は150以下で入力してください");
  }
  return true;
}

// 使う側で try/catch
try {
  validateAge(25);      // OK
  console.log("年齢は有効です");
} catch (error) {
  console.log(`バリデーションエラー: ${error.message}`);
}

try {
  validateAge(-5);      // RangeError
} catch (error) {
  console.log(`バリデーションエラー: ${error.message}`);
  // バリデーションエラー: 年齢は0以上で入力してください
}

try {
  validateAge("二十歳"); // TypeError
} catch (error) {
  console.log(`バリデーションエラー: ${error.message}`);
  // バリデーションエラー: 年齢は数値で入力してください
}
```

---

## 6. カスタムエラー

独自のエラークラスを作ると、エラーの種類を区別しやすくなります。

```javascript
// カスタムエラークラス
class ValidationError extends Error {
  constructor(field, message) {
    super(message);           // 親クラス(Error)のコンストラクタを呼ぶ
    this.name = "ValidationError";
    this.field = field;       // どのフィールドのエラーか
  }
}

class NotFoundError extends Error {
  constructor(resource, id) {
    super(`${resource}（ID: ${id}）が見つかりません`);
    this.name = "NotFoundError";
    this.resource = resource;
    this.id = id;
  }
}

// 使い方
function findUser(id) {
  const users = { 1: "田中", 2: "佐藤" };
  if (!users[id]) {
    throw new NotFoundError("ユーザー", id);
  }
  return users[id];
}

try {
  const user = findUser(99);
} catch (error) {
  if (error instanceof NotFoundError) {
    console.log(`${error.name}: ${error.message}`);
    // NotFoundError: ユーザー（ID: 99）が見つかりません
  } else {
    console.log(`予期しないエラー: ${error.message}`);
  }
}
```

### instanceof でエラーの種類を判定

```javascript
try {
  // なにかの処理
} catch (error) {
  if (error instanceof ValidationError) {
    console.log(`入力エラー（${error.field}）: ${error.message}`);
  } else if (error instanceof NotFoundError) {
    console.log(`見つかりません: ${error.message}`);
  } else {
    console.log(`予期しないエラー: ${error.message}`);
  }
}
```

---

## 7. 非同期処理でのエラーハンドリング

### async/await + try/catch

```javascript
async function fetchUserData(userId) {
  try {
    const user = await fetchUser(userId);
    console.log(`ユーザー: ${user.name}`);

    const posts = await fetchPosts(user.id);
    console.log(`投稿数: ${posts.length}`);
  } catch (error) {
    // await で発生したエラーをキャッチできる
    console.log(`データ取得エラー: ${error.message}`);
  } finally {
    console.log("データ取得処理が完了しました");
  }
}
```

### Promise の .catch

```javascript
fetchUser(99)
  .then((user) => {
    console.log(user.name);
  })
  .catch((error) => {
    console.log(`エラー: ${error}`);
  });
```

### 非同期で try/catch を忘れるとどうなる？

```javascript
// 悪い例: try/catch を忘れると、エラーが握りつぶされる可能性がある
async function badExample() {
  const user = await fetchUser(99); // エラーが起きるが...
  console.log(user.name);           // ここに到達しない
}

// UnhandledPromiseRejection の警告が出る
badExample();

// 良い例: 必ず try/catch で囲む
async function goodExample() {
  try {
    const user = await fetchUser(99);
    console.log(user.name);
  } catch (error) {
    console.log(`エラーを適切に処理: ${error.message}`);
  }
}
```

---

## 8. エラーハンドリングのベストプラクティス

### 1. 具体的なエラーメッセージを書く

```javascript
// 悪い例
throw new Error("エラー");

// 良い例
throw new Error("ユーザー名は3文字以上で入力してください");
```

### 2. 必要な範囲だけ try/catch で囲む

```javascript
// 悪い例: すべてを try に入れてしまう
try {
  const name = "田中";
  const age = 25;
  const result = riskyOperation();
  console.log(result);
} catch (error) {
  console.log(error);
}

// 良い例: エラーが起きうる部分だけ try に入れる
const name = "田中";
const age = 25;
try {
  const result = riskyOperation();
  console.log(result);
} catch (error) {
  console.log(error);
}
```

### 3. エラーを握りつぶさない

```javascript
// 悪い例: catch で何もしない
try {
  riskyOperation();
} catch (error) {
  // 何もしない → エラーが起きたことに気づけない
}

// 良い例: 少なくともログを出す
try {
  riskyOperation();
} catch (error) {
  console.error(`エラーが発生しました: ${error.message}`);
}
```

---

# 演習パート

## 演習: ユーザー入力のバリデーション

ユーザー登録フォームのバリデーション関数を作り、try/catch で安全に呼び出しましょう。

1. **validateUsername**: ユーザー名のバリデーション
2. **validateEmail**: メールアドレスのバリデーション
3. **validatePassword**: パスワードのバリデーション
4. **registerUser**: 全バリデーションをまとめて実行（try/catch で安全に）

### ファイルパス
- 演習: `exercises/exercise1.js`
- 解答: `exercises/answer1.js`

### ヒント

<details>
<summary>ヒント1: バリデーション関数の構造</summary>

```javascript
function validateUsername(username) {
  if (typeof username !== "string") {
    throw new TypeError("ユーザー名は文字列で入力してください");
  }
  if (username.length < 3) {
    throw new Error("ユーザー名は3文字以上で入力してください");
  }
  return true;
}
```

</details>

<details>
<summary>ヒント2: メールアドレスのチェック</summary>

簡易的なチェックとして `@` が含まれているかを確認します。
```javascript
if (!email.includes("@")) {
  throw new Error("メールアドレスの形式が正しくありません");
}
```

</details>

<details>
<summary>ヒント3: try/catch でまとめて呼び出す</summary>

```javascript
try {
  validateUsername(username);
  validateEmail(email);
  validatePassword(password);
  console.log("登録成功！");
} catch (error) {
  console.log(`登録失敗: ${error.message}`);
}
```

</details>

---

# クイズ

## Q1: try/catch/finally の実行順序で正しいものは？

```javascript
try {
  throw new Error("エラー！");
  console.log("A");
} catch (error) {
  console.log("B");
} finally {
  console.log("C");
}
console.log("D");
```

A) A → B → C → D
B) B → C → D
C) B → D
D) B → C

<details>
<summary>答え</summary>

**B) B → C → D**

throw でエラーが投げられるため A は実行されません。
catch で B が実行され、finally で C が実行され、その後 D が実行されます。
finally は必ず実行されます。

</details>

## Q2: 次のうち、正しい throw の使い方は？

A) `throw "エラーです";`
B) `throw new Error("エラーです");`
C) `throw 404;`
D) すべて正しい

<details>
<summary>答え</summary>

**D) すべて正しい**

throw は何でも投げられます。ただし、ベストプラクティスとしては B の `new Error()` を使うべきです。
Error オブジェクトにはスタックトレースなどの有用な情報が含まれるためです。

</details>

## Q3: 非同期関数でのエラーハンドリングで推奨される方法は？

A) .then() の中で if 文でチェックする
B) async/await + try/catch を使う
C) エラーは無視する
D) console.log でエラーメッセージだけ表示する

<details>
<summary>答え</summary>

**B) async/await + try/catch を使う**

async/await を使う場合は try/catch がエラーハンドリングの基本パターンです。
Promise の場合は .catch() も使えます。
エラーを無視する（C）のは最悪のパターンで、バグの発見が遅れます。

</details>

---

# まとめ

## 今日学んだこと
- **try/catch**: エラーが起きてもプログラムを止めずに処理を続ける
- **finally**: エラーの有無に関わらず必ず実行されるブロック
- **throw**: 意図的にエラーを発生させる（バリデーションなど）
- **Error オブジェクト**: name, message, stack プロパティでエラー情報を取得
- **カスタムエラー**: Error を継承して独自のエラークラスを作る
- **instanceof**: エラーの種類を判定する
- **非同期処理のエラー**: async/await では try/catch、Promise では .catch() を使う

## 次回予告
Day 16 からは**TypeScript**に入ります！JavaScript の知識をベースに、型の力でより安全なコードを書く方法を学びましょう。
