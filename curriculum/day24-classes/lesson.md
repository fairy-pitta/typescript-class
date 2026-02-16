---
day: 24
title: "クラスとTypeScript"
prev: day23-ts-review
next: day25-enum-utility-types
estimated_minutes: 10
prerequisites: "TypeScriptの基本型、interface、型の絞り込み、ジェネリクス"
---

# CLAUDE_INSTRUCTIONS

このレッスンでは、TypeScriptにおけるクラスの使い方を教える。

## 対話の流れ
1. まず class 構文の基本（constructor、メソッド）を復習する（JavaScriptで学んだ内容がある場合はそれを活かす）
2. TypeScript 固有のアクセス修飾子（public / private / protected）を段階的に導入する
3. readonly プロパティを紹介する
4. interface と class の関係（implements）を教える
5. 抽象クラス（abstract）を紹介する
6. 演習で動物クラスの継承階層を作らせる

## 重点ポイント
- アクセス修飾子はTypeScript独自の機能であり、コンパイル時のチェックであることを伝える
- `implements` は「このクラスはこのinterfaceの形を満たしていることを保証する」と説明する
- `abstract` は「直接インスタンス化できない、継承して使うことを前提としたクラス」と説明する
- コンストラクタ引数にアクセス修飾子を付ける省略記法（パラメータプロパティ）は非常に便利なので強調する

## つまずきやすいポイントへの対処法
- private と protected の違いが分かりにくいので、具体的な例（子クラスからアクセスできるかどうか）で示す
- interface の implements と class の extends の違いを混同しがちなので、明確に区別する
- abstract メソッドは「中身を書かない」ことに違和感を持つ学習者がいるので、「子クラスで必ず実装することを強制する仕組み」と説明する

---

# 理解パート

## クラスの基本

TypeScriptのクラスはJavaScriptのクラスに型の機能を追加したものです。

### 基本的なクラスの定義

```typescript
class Person {
  // プロパティの宣言（型注釈付き）
  name: string;
  age: number;

  // コンストラクタ
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  // メソッド
  greet(): string {
    return `こんにちは、${this.name}です。${this.age}歳です。`;
  }
}

const person = new Person("太郎", 25);
console.log(person.greet()); // こんにちは、太郎です。25歳です。
console.log(person.name);    // 太郎
```

### コンストラクタの省略記法（パラメータプロパティ）

コンストラクタの引数にアクセス修飾子を付けると、プロパティ宣言と代入を省略できます。

```typescript
// 省略記法を使わない場合
class PersonVerbose {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

// 省略記法を使う場合（同じ意味！）
class PersonShort {
  constructor(public name: string, public age: number) {}
}

// どちらも同じように使える
const p = new PersonShort("花子", 30);
console.log(p.name); // 花子
console.log(p.age);  // 30
```

## アクセス修飾子

TypeScriptでは3つのアクセス修飾子を使えます。

| 修飾子 | クラス内 | 子クラス | クラス外 |
|--------|---------|---------|---------|
| public（デフォルト） | OK | OK | OK |
| protected | OK | OK | NG |
| private | OK | NG | NG |

```typescript
class BankAccount {
  public ownerName: string;       // どこからでもアクセス可能
  protected balance: number;       // このクラスと子クラスからのみ
  private accountNumber: string;   // このクラスからのみ

  constructor(ownerName: string, accountNumber: string, initialBalance: number) {
    this.ownerName = ownerName;
    this.accountNumber = accountNumber;
    this.balance = initialBalance;
  }

  // public メソッド
  public getBalance(): number {
    return this.balance;
  }

  // private メソッド（内部処理用）
  private formatAccountNumber(): string {
    return `****-${this.accountNumber.slice(-4)}`;
  }

  public getAccountInfo(): string {
    return `${this.ownerName} (${this.formatAccountNumber()}): ${this.balance}円`;
  }
}

class SavingsAccount extends BankAccount {
  private interestRate: number;

  constructor(ownerName: string, accountNumber: string, balance: number, interestRate: number) {
    super(ownerName, accountNumber, balance);
    this.interestRate = interestRate;
  }

  // protected な balance にはアクセスできる
  addInterest(): void {
    this.balance += this.balance * this.interestRate;
    // this.accountNumber; // エラー！ private なのでアクセスできない
  }
}

const account = new SavingsAccount("太郎", "1234567890", 100000, 0.01);
console.log(account.ownerName);    // OK: public
console.log(account.getBalance()); // OK: public メソッド経由
// console.log(account.balance);    // エラー！ protected
// console.log(account.accountNumber); // エラー！ private
```

## readonly プロパティ

`readonly` を付けたプロパティは、コンストラクタでのみ値を設定でき、それ以降は変更できません。

```typescript
class Config {
  readonly appName: string;
  readonly version: string;
  public debugMode: boolean;

  constructor(appName: string, version: string, debugMode: boolean = false) {
    this.appName = appName;
    this.version = version;
    this.debugMode = debugMode;
  }

  enableDebug(): void {
    this.debugMode = true;    // OK: readonly ではない
    // this.appName = "New";  // エラー！ readonly なので変更できない
  }
}

const config = new Config("MyApp", "1.0.0");
console.log(config.appName);  // "MyApp"
// config.appName = "Other";  // エラー！ readonly
```

## implements（interfaceとclassの関係）

`implements` を使うと、クラスが特定のinterfaceを満たすことを保証できます。

```typescript
// インターフェースの定義
interface Soundable {
  name: string;
  makeSound(): string;
}

interface Movable {
  move(distance: number): string;
}

// Soundable と Movable を実装するクラス（複数のinterfaceをimplementsできる）
class Dog implements Soundable, Movable {
  constructor(public name: string) {}

  makeSound(): string {
    return `${this.name}: ワンワン！`;
  }

  move(distance: number): string {
    return `${this.name}が${distance}m走りました`;
  }
}

class Cat implements Soundable {
  constructor(public name: string) {}

  makeSound(): string {
    return `${this.name}: ニャー！`;
  }
}

// interface の型として扱える
const animals: Soundable[] = [new Dog("ポチ"), new Cat("タマ")];

for (const animal of animals) {
  console.log(animal.makeSound());
}
// ポチ: ワンワン！
// タマ: ニャー！
```

## 抽象クラス（abstract）

`abstract` クラスは直接インスタンス化できず、継承して使うことを前提としたクラスです。`abstract` メソッドは子クラスでの実装を強制します。

```typescript
// 抽象クラス（直接 new できない）
abstract class Animal {
  constructor(
    public name: string,
    protected age: number
  ) {}

  // 通常のメソッド（継承される）
  getInfo(): string {
    return `${this.name}（${this.age}歳）`;
  }

  // 抽象メソッド（子クラスで必ず実装する）
  abstract speak(): string;

  // 抽象メソッド
  abstract getType(): string;
}

class DogAnimal extends Animal {
  constructor(name: string, age: number, private breed: string) {
    super(name, age);
  }

  // 抽象メソッドの実装（書かないとエラー）
  speak(): string {
    return "ワンワン！";
  }

  getType(): string {
    return `犬（${this.breed}）`;
  }
}

class CatAnimal extends Animal {
  constructor(name: string, age: number, private isIndoor: boolean) {
    super(name, age);
  }

  speak(): string {
    return "ニャー！";
  }

  getType(): string {
    return this.isIndoor ? "室内猫" : "外猫";
  }
}

// const animal = new Animal("test", 1); // エラー！ abstract クラスは new できない

const dog = new DogAnimal("ポチ", 3, "柴犬");
const cat = new CatAnimal("タマ", 5, true);

console.log(`${dog.getInfo()} - ${dog.getType()} - ${dog.speak()}`);
// ポチ（3歳） - 犬（柴犬） - ワンワン！

console.log(`${cat.getInfo()} - ${cat.getType()} - ${cat.speak()}`);
// タマ（5歳） - 室内猫 - ニャー！

// 抽象クラスの型として配列に入れられる
const pets: Animal[] = [dog, cat];
for (const pet of pets) {
  console.log(`${pet.name}の鳴き声: ${pet.speak()}`);
}
```

## クラスとinterfaceの組み合わせ

```typescript
interface Printable {
  print(): void;
}

abstract class Shape {
  abstract getArea(): number;
  abstract getName(): string;
}

// abstract class を継承し、interface を実装する
class Circle extends Shape implements Printable {
  constructor(private radius: number) {
    super();
  }

  getArea(): number {
    return Math.PI * this.radius ** 2;
  }

  getName(): string {
    return "円";
  }

  print(): void {
    console.log(`${this.getName()}（半径: ${this.radius}）- 面積: ${this.getArea().toFixed(2)}`);
  }
}

const circle = new Circle(5);
circle.print(); // 円（半径: 5）- 面積: 78.54
```

---

# 演習パート

## 演習: 動物クラスの継承階層を作ろう

抽象クラス `Animal` を基底クラスにして、`Dog` クラスと `Cat` クラスを作りましょう。`Soundable` インターフェースを implements します。

### 要件

**Step 1: Soundable インターフェース**
- `makeSound(): string` メソッドを持つ

**Step 2: Animal 抽象クラス**
- `name`（public）、`age`（protected）プロパティ
- `getInfo(): string` メソッド（通常メソッド）- "名前（X歳）" を返す
- `abstract getType(): string` 抽象メソッド

**Step 3: Dog クラス**
- Animal を extends、Soundable を implements
- `breed`（private）プロパティを追加
- `makeSound()` で "ワンワン！" を返す
- `getType()` で "犬（品種名）" を返す
- `fetch(): string` メソッドを追加（"名前がボールを取ってきた！" を返す）

**Step 4: Cat クラス**
- Animal を extends、Soundable を implements
- `isIndoor`（private）プロパティを追加
- `makeSound()` で "ニャー！" を返す
- `getType()` で "室内猫" または "外猫" を返す
- `purr(): string` メソッドを追加（"名前がゴロゴロ言っています" を返す）

### ファイルパス
- 演習ファイル: `exercises/exercise.ts`
- 解答ファイル: `exercises/answer.ts`
- 実行コマンド: `npx tsx exercises/exercise.ts`

### ヒント

<details>
<summary>ヒント1: 抽象クラスの定義</summary>

`abstract` キーワードをクラスとメソッドに付けます。
```typescript
abstract class Animal {
  constructor(public name: string, protected age: number) {}
  abstract getType(): string;
}
```
</details>

<details>
<summary>ヒント2: extends と implements の同時使用</summary>

`extends` で継承し、`implements` でインターフェースを実装します。
```typescript
class Dog extends Animal implements Soundable {
  // Animal の abstract メソッドと Soundable のメソッドを両方実装する
}
```
</details>

<details>
<summary>ヒント3: super() の呼び出し</summary>

子クラスのコンストラクタでは `super()` で親クラスのコンストラクタを呼びます。
```typescript
constructor(name: string, age: number, private breed: string) {
  super(name, age); // 親の constructor を呼ぶ
}
```
</details>

---

# クイズ

## Q1. アクセス修飾子について

```typescript
class Parent {
  public a: number = 1;
  protected b: number = 2;
  private c: number = 3;
}

class Child extends Parent {
  showValues(): void {
    console.log(this.a); // (A)
    console.log(this.b); // (B)
    console.log(this.c); // (C)
  }
}
```

コンパイルエラーになるのはどれ？

- a) (A) のみ
- b) (C) のみ
- c) (B) と (C)
- d) エラーなし

**答え: b) (C) のみ**
`private` は宣言したクラスの内部からのみアクセスできます。`protected` は子クラスからアクセスできるため、(B) はOKです。

## Q2. abstract クラスについて

```typescript
abstract class Shape {
  abstract getArea(): number;
}

const shape = new Shape();
```

このコードはコンパイルできる？

- a) コンパイルできる
- b) コンパイルエラー（abstract クラスは new できない）
- c) コンパイルエラー（getArea が未実装）
- d) 実行時エラー

**答え: b) コンパイルエラー（abstract クラスは new できない）**
abstract クラスは直接インスタンス化できません。extends して子クラスを作り、abstract メソッドを実装してから new します。

## Q3. implements について

```typescript
interface Loggable {
  log(): void;
}

class MyClass implements Loggable {
  // log メソッドを実装しない
}
```

このコードはコンパイルできる？

- a) コンパイルできる（implements は任意）
- b) コンパイルエラー（log メソッドが実装されていない）
- c) コンパイルできるが、実行時にエラーになる

**答え: b) コンパイルエラー**
`implements` でinterfaceを指定した場合、そのinterfaceで定義されたすべてのプロパティとメソッドを実装しなければなりません。

---

# まとめ

## 今日学んだこと
- **class 構文の基本**: constructor、メソッド、プロパティの定義
- **パラメータプロパティ**: コンストラクタ引数にアクセス修飾子を付ける省略記法
- **アクセス修飾子**: `public`（どこからでも）、`protected`（自クラスと子クラス）、`private`（自クラスのみ）
- **readonly**: 初期化後に変更不可なプロパティ
- **implements**: クラスがinterfaceを満たすことを保証する
- **abstract クラス**: 直接 new できない基底クラス。abstract メソッドで子クラスに実装を強制する

## 次回予告
次回（Day 25）では**Enum（列挙型）とユーティリティ型**を学びます。TypeScriptが標準で提供する便利な型変換ツール（Partial、Pick、Omit、Recordなど）を使いこなせるようになります。
