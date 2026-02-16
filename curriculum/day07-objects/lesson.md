---
day: 7
title: "オブジェクト"
prev: day06-arrays
next: day08-strings
estimated_minutes: 10
prerequisites: "変数、データ型、条件分岐、ループ、関数、配列"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、JavaScriptのオブジェクトを教える。

## 対話の流れ
1. 「配列は順番でデータを管理した。では名前（ラベル）でデータを管理したい場合は？」と問いかける
2. オブジェクトリテラルの作り方を教える
3. ドット記法とブラケット記法の使い分けを教える
4. プロパティの追加・変更・削除を実演する
5. ネストしたオブジェクトを紹介する
6. Object.keys / values / entries を紹介する
7. 演習に誘導する

## 重点ポイント
- オブジェクトは「キーと値のペア」であることを強調する
- ドット記法が基本だが、変数をキーとして使うときはブラケット記法が必要であることを教える
- 配列とオブジェクトの使い分けを意識させる（順序が重要→配列、名前でアクセス→オブジェクト）

## 注意点
- this キーワードやメソッド定義はここでは深入りしない
- プロトタイプやクラスはDay 24で扱う
- 参照渡しの問題はここでは軽く触れる程度にする

---

# 理解パート

## オブジェクトとは？

オブジェクト（Object）は、**キー（名前）と値のペア**でデータを管理するデータ構造です。配列が「順番でアクセスする」のに対し、オブジェクトは「名前でアクセスする」のが特徴です。

### オブジェクトの作り方

```javascript
// オブジェクトリテラルで作成
const person = {
  name: "田中太郎",
  age: 25,
  city: "東京"
};

// 空のオブジェクトを作る
const emptyObj = {};
```

### プロパティへのアクセス

#### ドット記法（基本）

```javascript
const person = {
  name: "田中太郎",
  age: 25,
  city: "東京"
};

console.log(person.name); // "田中太郎"
console.log(person.age);  // 25
console.log(person.city); // "東京"
```

#### ブラケット記法（変数でキーを指定するとき）

```javascript
const person = {
  name: "田中太郎",
  age: 25
};

// 文字列でアクセス
console.log(person["name"]); // "田中太郎"

// 変数をキーとして使う場合（ドット記法ではできない！）
const key = "age";
console.log(person[key]); // 25

// ドット記法だと変数として解釈されない
console.log(person.key); // undefined（"key"というプロパティを探してしまう）
```

### プロパティの追加・変更・削除

```javascript
const car = {
  brand: "トヨタ",
  color: "白"
};

// プロパティの追加
car.year = 2023;
console.log(car); // { brand: "トヨタ", color: "白", year: 2023 }

// プロパティの変更
car.color = "赤";
console.log(car.color); // "赤"

// プロパティの削除
delete car.year;
console.log(car); // { brand: "トヨタ", color: "赤" }
```

### ネストしたオブジェクト

オブジェクトの中にオブジェクトや配列を持つこともできます。

```javascript
const student = {
  name: "鈴木花子",
  age: 20,
  address: {
    prefecture: "大阪府",
    city: "大阪市"
  },
  hobbies: ["読書", "映画鑑賞", "料理"]
};

// ネストしたオブジェクトへのアクセス
console.log(student.address.city);  // "大阪市"
console.log(student.hobbies[0]);    // "読書"
console.log(student.hobbies.length); // 3
```

## Object のユーティリティメソッド

### Object.keys() - キーの一覧を配列で取得

```javascript
const fruit = { name: "りんご", color: "赤", price: 200 };
const keys = Object.keys(fruit);
console.log(keys); // ["name", "color", "price"]
```

### Object.values() - 値の一覧を配列で取得

```javascript
const fruit = { name: "りんご", color: "赤", price: 200 };
const values = Object.values(fruit);
console.log(values); // ["りんご", "赤", 200]
```

### Object.entries() - [キー, 値] のペアの配列を取得

```javascript
const fruit = { name: "りんご", color: "赤", price: 200 };
const entries = Object.entries(fruit);
console.log(entries);
// [ ["name", "りんご"], ["color", "赤"], ["price", 200] ]

// for...of ループと組み合わせると便利
for (const [key, value] of Object.entries(fruit)) {
  console.log(key + ": " + value);
}
// name: りんご
// color: 赤
// price: 200
```

---

# 演習パート

## 演習: ユーザープロフィール管理

ユーザーのプロフィールをオブジェクトで管理するプログラムを作りましょう。

1. **createProfile(name, age, hobbies)** - プロフィールオブジェクトを作成して返す
2. **showProfile(profile)** - プロフィールの情報をわかりやすく表示する
3. **addHobby(profile, hobby)** - 趣味を追加する
4. **updateAge(profile, newAge)** - 年齢を更新する
5. **showAllKeys(profile)** - プロフィールの全キーを表示する

### ファイルパス
- 演習ファイル: `exercises/exercise1.js`
- 解答ファイル: `exercises/answer1.js`

### ヒント
- createProfile は `{ name: name, age: age, hobbies: hobbies }` のようなオブジェクトを return する
- 趣味は配列なので、push で追加できる
- Object.keys() でキーの一覧が取得できる

---

# クイズ

## Q1. オブジェクトのアクセス方法
```javascript
const obj = { x: 10, y: 20, z: 30 };
const key = "y";
console.log(obj[key]);
```
何が表示される？

- a) undefined
- b) "y"
- c) 20
- d) エラーになる

**答え: c) 20**（ブラケット記法で変数keyの値"y"をキーとして使い、obj["y"]つまり20が取得される）

## Q2. ネストしたオブジェクト
```javascript
const data = {
  user: {
    name: "太郎",
    scores: [80, 90, 70]
  }
};
console.log(data.user.scores[1]);
```
何が表示される？

- a) 80
- b) 90
- c) 70
- d) undefined

**答え: b) 90**（data.userでuserオブジェクト、.scoresで配列[80,90,70]、[1]で2番目の要素90）

## Q3. Object.keys について
```javascript
const book = { title: "JS入門", pages: 300, author: "山田" };
console.log(Object.keys(book).length);
```
何が表示される？

- a) 1
- b) 2
- c) 3
- d) 0

**答え: c) 3**（Object.keysは["title", "pages", "author"]を返し、その長さは3）

---

# まとめ

## 今日学んだこと
- オブジェクトは **キーと値のペア** でデータを管理する
- **ドット記法** `obj.key` と **ブラケット記法** `obj["key"]` でアクセスできる
- ブラケット記法は変数をキーとして使いたいときに必要
- オブジェクトの中にオブジェクトや配列を **ネスト** できる
- `Object.keys()` / `Object.values()` / `Object.entries()` で一覧を取得できる

## 次回予告
次回（Day 8）では**文字列操作**を学びます。テンプレートリテラルや、文字列を加工する便利なメソッドをたくさん紹介します。
