---
day: 14
title: "非同期処理"
prev: day13-modules
next: day15-error-handling
estimated_minutes: 10
prerequisites: "関数（Day 5）、コールバック関数の概念（Day 11）"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、JavaScriptの非同期処理（setTimeout, Promise, async/await）を学ぶ。

## 教え方の流れ
1. 同期と非同期の違いを身近な例えで説明する（レストランの注文など）
2. setTimeout で「遅延実行」を体感させる
3. コールバック地獄の問題を見せる
4. Promise で解決できることを示す
5. async/await でさらに読みやすく書けることを示す
6. 演習で setTimeout を使ったシミュレーションを行う

## 重点ポイント
- 非同期処理は「待たずに次に進む」こと
- Promise の3つの状態（pending, fulfilled, rejected）
- async/await は Promise の糖衣構文（中身は Promise）

## つまずきやすいポイントへの対処法
- 「console.log の順番が予想と違う」→ 非同期は「後回し」にされると説明
- 「Promise の .then() チェーンが分かりにくい」→ async/await を先に使わせてもよい
- 「await はどこで使える？」→ async 関数の中だけ

---

# 理解パート

## 1. 同期と非同期の違い

### 同期処理（Synchronous）

コードが**上から順番に**、1行ずつ実行されます。前の処理が終わるまで次に進みません。

```javascript
console.log("1番目");
console.log("2番目");
console.log("3番目");
// 出力: 1番目 → 2番目 → 3番目
```

### 非同期処理（Asynchronous）

時間のかかる処理を**待たずに次に進み**、完了したら結果を受け取ります。

```javascript
console.log("1番目");
setTimeout(() => {
  console.log("2番目（1秒後）");
}, 1000);
console.log("3番目");

// 出力:
// 1番目
// 3番目       ← 2番目を待たずに先に実行される！
// 2番目（1秒後） ← 1秒後に実行される
```

### 身近な例え

**同期** = レストランで料理が出てくるまで席で待ち、食べ終わってから次の注文をする
**非同期** = フードコートで注文して番号札をもらい、待っている間に別の店でも注文できる

---

## 2. setTimeout - 遅延実行

`setTimeout` は指定した時間（ミリ秒）後に処理を実行します。

```javascript
// 2秒後に実行
setTimeout(() => {
  console.log("2秒経ちました！");
}, 2000);

// 0秒後でも非同期
setTimeout(() => {
  console.log("これも非同期");
}, 0);

console.log("これが先に表示される");

// 出力:
// これが先に表示される
// これも非同期
// 2秒経ちました！
```

### データ取得のシミュレーション

実際のアプリでは API からデータを取得しますが、ここでは `setTimeout` でシミュレートします。

```javascript
function fetchUserData(callback) {
  console.log("データ取得中...");
  setTimeout(() => {
    const user = { id: 1, name: "田中" };
    callback(user); // データが「届いた」らコールバックを実行
  }, 1000);
}

fetchUserData((user) => {
  console.log(`取得完了: ${user.name}`);
});

// 出力:
// データ取得中...
// （1秒後）取得完了: 田中
```

---

## 3. コールバック地獄

複数の非同期処理を順番に実行しようとすると、ネストが深くなります。

```javascript
// ユーザーを取得 → 注文を取得 → 商品を取得（コールバック地獄）
function getUser(userId, callback) {
  setTimeout(() => {
    callback({ id: userId, name: "田中" });
  }, 1000);
}

function getOrders(userId, callback) {
  setTimeout(() => {
    callback([{ orderId: 101, product: "ノートPC" }]);
  }, 1000);
}

function getProduct(productName, callback) {
  setTimeout(() => {
    callback({ name: productName, price: 80000 });
  }, 1000);
}

// ネストが深い...読みにくい...
getUser(1, (user) => {
  console.log(`ユーザー: ${user.name}`);
  getOrders(user.id, (orders) => {
    console.log(`注文: ${orders[0].product}`);
    getProduct(orders[0].product, (product) => {
      console.log(`価格: ${product.price}円`);
      // さらにネストが続く可能性...
    });
  });
});
```

これを **Promise** で解決します。

---

## 4. Promise - 約束

`Promise` は「将来の結果を約束する」オブジェクトです。

### Promise の3つの状態

- **pending**（保留中）: まだ結果が出ていない
- **fulfilled**（成功）: 処理が成功した → `resolve()` が呼ばれた
- **rejected**（失敗）: 処理が失敗した → `reject()` が呼ばれた

### Promise の作り方

```javascript
const promise = new Promise((resolve, reject) => {
  // 非同期処理
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve("成功しました！"); // 成功時
    } else {
      reject("失敗しました..."); // 失敗時
    }
  }, 1000);
});
```

### Promise の使い方（.then / .catch）

```javascript
promise
  .then((result) => {
    console.log(result); // "成功しました！"
  })
  .catch((error) => {
    console.log(error); // （失敗時のみ）"失敗しました..."
  });
```

### コールバック地獄を Promise で解決

```javascript
function getUser(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, name: "田中" });
    }, 1000);
  });
}

function getOrders(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([{ orderId: 101, product: "ノートPC" }]);
    }, 1000);
  });
}

function getProduct(productName) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: productName, price: 80000 });
    }, 1000);
  });
}

// .then チェーンでフラットに書ける
getUser(1)
  .then((user) => {
    console.log(`ユーザー: ${user.name}`);
    return getOrders(user.id);
  })
  .then((orders) => {
    console.log(`注文: ${orders[0].product}`);
    return getProduct(orders[0].product);
  })
  .then((product) => {
    console.log(`価格: ${product.price}円`);
  })
  .catch((error) => {
    console.log(`エラー: ${error}`);
  });
```

---

## 5. async/await - もっと読みやすく

`async/await` は Promise をさらに読みやすく書ける構文です。

```javascript
// async をつけた関数の中で await が使える
async function main() {
  const user = await getUser(1);
  console.log(`ユーザー: ${user.name}`);

  const orders = await getOrders(user.id);
  console.log(`注文: ${orders[0].product}`);

  const product = await getProduct(orders[0].product);
  console.log(`価格: ${product.price}円`);
}

main();
```

### async/await のポイント

- `async` をつけた関数の中で `await` が使える
- `await` は Promise の結果が返るまで**待つ**
- コードが上から下へ、同期処理のように読める
- エラーハンドリングは `try/catch` を使う（Day 15 で詳しく学ぶ）

```javascript
async function main() {
  try {
    const user = await getUser(1);
    console.log(`ユーザー: ${user.name}`);
  } catch (error) {
    console.log(`エラー: ${error}`);
  }
}
```

---

## 6. Promise の便利なメソッド

### Promise.all - すべて完了を待つ

複数の非同期処理を**並列**に実行して、全部終わるのを待ちます。

```javascript
async function fetchAllData() {
  const [user, orders, settings] = await Promise.all([
    getUser(1),          // 1秒
    getOrders(1),        // 1秒
    getSettings(),       // 1秒
  ]);
  // 全部並列で実行するので、合計約1秒で完了（3秒ではない）

  console.log(user, orders, settings);
}
```

### Promise.race - 最初に完了したものを使う

```javascript
// タイムアウト処理に使える
function timeout(ms) {
  return new Promise((_, reject) => {
    setTimeout(() => reject("タイムアウト"), ms);
  });
}

async function fetchWithTimeout() {
  try {
    const result = await Promise.race([
      getUser(1),     // データ取得
      timeout(3000),  // 3秒でタイムアウト
    ]);
    console.log(result);
  } catch (error) {
    console.log(error); // "タイムアウト"
  }
}
```

---

## 7. 実行順序の理解

```javascript
console.log("1: 開始");

setTimeout(() => {
  console.log("2: setTimeout（0ms）");
}, 0);

Promise.resolve().then(() => {
  console.log("3: Promise");
});

console.log("4: 終了");

// 出力順:
// 1: 開始
// 4: 終了
// 3: Promise     ← マイクロタスク（優先度高い）
// 2: setTimeout  ← マクロタスク（優先度低い）
```

覚えておくべき順番:
1. 同期コード（即座に実行）
2. マイクロタスク（Promise の .then など）
3. マクロタスク（setTimeout など）

---

# 演習パート

## 演習: 非同期データ取得のシミュレーション

setTimeout を使って「データ取得」をシミュレートし、Promise と async/await で実装します。

1. **fetchUser**: ユーザー情報を取得する（1秒後に返す）
2. **fetchPosts**: ユーザーの投稿一覧を取得する（1秒後に返す）
3. **fetchComments**: 投稿のコメントを取得する（1秒後に返す）
4. **main**: 3つの関数を async/await で順番に呼び出す

### ファイルパス
- 演習: `exercises/exercise1.js`
- 解答: `exercises/answer1.js`

### ヒント

<details>
<summary>ヒント1: Promise でラップする</summary>

```javascript
function fetchUser(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, name: "田中" });
    }, 1000);
  });
}
```

</details>

<details>
<summary>ヒント2: async/await の書き方</summary>

```javascript
async function main() {
  const user = await fetchUser(1);
  console.log(user);
}
main();
```

</details>

<details>
<summary>ヒント3: 経過時間の計測</summary>

```javascript
const start = Date.now();
// ... 処理 ...
const elapsed = Date.now() - start;
console.log(`経過時間: ${elapsed}ms`);
```

</details>

---

# クイズ

## Q1: 次のコードの出力順は？

```javascript
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
```

A) A → B → C
B) A → C → B
C) B → A → C
D) C → A → B

<details>
<summary>答え</summary>

**B) A → C → B**

`setTimeout` は 0ms でも非同期なので、同期コード（A, C）がすべて実行された後に B が実行されます。

</details>

## Q2: async/await について正しいものは？

A) await はどこでも使える
B) async 関数は必ず Promise を返す
C) await は処理をブロックして、プログラム全体を止める
D) async/await は Promise とは無関係

<details>
<summary>答え</summary>

**B) async 関数は必ず Promise を返す**

async 関数は自動的に Promise を返します。
await は async 関数の中でしか使えません（A は誤り）。
await はその関数の中で待つだけで、プログラム全体は止まりません（C は誤り）。

</details>

## Q3: Promise.all の特徴は？

A) 渡した Promise を1つずつ順番に実行する
B) 渡した Promise をすべて並列に実行し、全部完了するまで待つ
C) 最初に完了した Promise の結果だけを返す
D) エラーが起きても無視して続行する

<details>
<summary>答え</summary>

**B) 渡した Promise をすべて並列に実行し、全部完了するまで待つ**

Promise.all は並列実行です。1つでもエラーが起きると全体が reject されます。
C は Promise.race の説明です。

</details>

---

# まとめ

## 今日学んだこと
- **同期処理**: 上から順番に実行、前の処理が終わるまで待つ
- **非同期処理**: 時間のかかる処理を待たずに先に進む
- **setTimeout**: 指定時間後に処理を実行する
- **コールバック地獄**: ネストが深くなって読みにくくなる問題
- **Promise**: 非同期処理の結果を「約束」するオブジェクト（pending → fulfilled / rejected）
- **async/await**: Promise を同期処理のように読みやすく書ける構文
- **Promise.all**: 複数の非同期処理を並列実行して全部の完了を待つ

## 次回予告
Day 15 では**エラーハンドリング**を学びます。try/catch/finally、throw、カスタムエラーなど、エラーを適切に処理する方法を身につけましょう。非同期処理のエラーハンドリングも扱います。
