// ============================================
// Day 24 演習: 動物クラスの継承階層を作ろう
// ============================================
// 抽象クラス Animal を基底に、Dog と Cat クラスを作りましょう。
// Soundable インターフェースを implements します。
//
// 実行コマンド: npx tsx exercises/exercise.ts
// ============================================

// --- Step 1: Soundable インターフェース ---
// TODO: Soundable インターフェースを定義してください
// makeSound(): string メソッドを持つ
//
// interface Soundable {
//   ...
// }

// --- Step 2: Animal 抽象クラス ---
// TODO: Animal 抽象クラスを定義してください
// - name（public）、age（protected）プロパティ
//   ※ パラメータプロパティ（コンストラクタ引数に修飾子を付ける）を使いましょう
// - getInfo(): string メソッド → "名前（X歳）" を返す
// - abstract getType(): string 抽象メソッド
//
// abstract class Animal {
//   constructor(...) {
//     ...
//   }
//
//   getInfo(): string {
//     ...
//   }
//
//   abstract getType(): string;
// }

// --- Step 3: Dog クラス ---
// TODO: Dog クラスを定義してください
// - Animal を extends、Soundable を implements
// - breed（private）プロパティを追加
// - makeSound() で "ワンワン！" を返す
// - getType() で "犬（品種名）" を返す
// - fetch(): string メソッドを追加 → "名前がボールを取ってきた！" を返す
//
// class Dog extends Animal implements Soundable {
//   constructor(name: string, age: number, private breed: string) {
//     ...
//   }
//
//   makeSound(): string { ... }
//   getType(): string { ... }
//   fetch(): string { ... }
// }

// --- Step 4: Cat クラス ---
// TODO: Cat クラスを定義してください
// - Animal を extends、Soundable を implements
// - isIndoor（private）プロパティを追加
// - makeSound() で "ニャー！" を返す
// - getType() で isIndoor が true なら "室内猫"、false なら "外猫" を返す
// - purr(): string メソッドを追加 → "名前がゴロゴロ言っています" を返す
//
// class Cat extends Animal implements Soundable {
//   constructor(name: string, age: number, private isIndoor: boolean) {
//     ...
//   }
//
//   makeSound(): string { ... }
//   getType(): string { ... }
//   purr(): string { ... }
// }

// --- テスト用コード ---
// すべてのクラスが実装できたら、以下のコメントを解除して実行してみましょう。

// // インスタンスの作成
// const dog = new Dog("ポチ", 3, "柴犬");
// const cat = new Cat("タマ", 5, true);
// const strayDog = new Dog("ハチ", 7, "秋田犬");
// const strayCat = new Cat("ミケ", 2, false);
//
// // 基本情報の表示
// console.log("=== 動物の基本情報 ===");
// console.log(`${dog.getInfo()} - ${dog.getType()}`);
// console.log(`${cat.getInfo()} - ${cat.getType()}`);
// console.log(`${strayDog.getInfo()} - ${strayDog.getType()}`);
// console.log(`${strayCat.getInfo()} - ${strayCat.getType()}`);
//
// // 鳴き声
// console.log("\n=== 鳴き声 ===");
// const animals: Soundable[] = [dog, cat, strayDog, strayCat];
// for (const animal of animals) {
//   console.log(animal.makeSound());
// }
//
// // 固有メソッド
// console.log("\n=== 固有の行動 ===");
// console.log(dog.fetch());
// console.log(cat.purr());
// console.log(strayDog.fetch());
// console.log(strayCat.purr());
//
// // Animal 型の配列として扱う
// console.log("\n=== Animal 型の配列 ===");
// const allAnimals: Animal[] = [dog, cat, strayDog, strayCat];
// for (const animal of allAnimals) {
//   console.log(`${animal.getInfo()} は ${animal.getType()} です`);
// }
//
// // abstract クラスは直接 new できないことを確認
// // const animal = new Animal("テスト", 1); // これはエラーになる！
