// ============================================
// Day 24 演習: 動物クラスの継承階層を作ろう（模範解答）
// ============================================
// 実行コマンド: npx tsx exercises/answer.ts
// ============================================

// --- Step 1: Soundable インターフェース ---

interface Soundable {
  makeSound(): string;
}

// --- Step 2: Animal 抽象クラス ---

abstract class Animal {
  // パラメータプロパティで簡潔に書く
  constructor(
    public name: string,
    protected age: number
  ) {}

  // 通常メソッド（子クラスに継承される）
  getInfo(): string {
    return `${this.name}（${this.age}歳）`;
  }

  // 抽象メソッド（子クラスで必ず実装する）
  abstract getType(): string;
}

// --- Step 3: Dog クラス ---

class Dog extends Animal implements Soundable {
  constructor(
    name: string,
    age: number,
    private breed: string
  ) {
    super(name, age); // 親クラスのコンストラクタを呼ぶ
  }

  // Soundable インターフェースの実装
  makeSound(): string {
    return "ワンワン！";
  }

  // Animal 抽象メソッドの実装
  getType(): string {
    return `犬（${this.breed}）`;
  }

  // Dog 固有のメソッド
  fetch(): string {
    return `${this.name}がボールを取ってきた！`;
  }
}

// --- Step 4: Cat クラス ---

class Cat extends Animal implements Soundable {
  constructor(
    name: string,
    age: number,
    private isIndoor: boolean
  ) {
    super(name, age);
  }

  // Soundable インターフェースの実装
  makeSound(): string {
    return "ニャー！";
  }

  // Animal 抽象メソッドの実装
  getType(): string {
    return this.isIndoor ? "室内猫" : "外猫";
  }

  // Cat 固有のメソッド
  purr(): string {
    return `${this.name}がゴロゴロ言っています`;
  }
}

// --- テスト用コード ---

// インスタンスの作成
const dog = new Dog("ポチ", 3, "柴犬");
const cat = new Cat("タマ", 5, true);
const strayDog = new Dog("ハチ", 7, "秋田犬");
const strayCat = new Cat("ミケ", 2, false);

// 基本情報の表示
console.log("=== 動物の基本情報 ===");
console.log(`${dog.getInfo()} - ${dog.getType()}`);
console.log(`${cat.getInfo()} - ${cat.getType()}`);
console.log(`${strayDog.getInfo()} - ${strayDog.getType()}`);
console.log(`${strayCat.getInfo()} - ${strayCat.getType()}`);

// 鳴き声
console.log("\n=== 鳴き声 ===");
const animals: Soundable[] = [dog, cat, strayDog, strayCat];
for (const animal of animals) {
  console.log(animal.makeSound());
}

// 固有メソッド
console.log("\n=== 固有の行動 ===");
console.log(dog.fetch());
console.log(cat.purr());
console.log(strayDog.fetch());
console.log(strayCat.purr());

// Animal 型の配列として扱う
console.log("\n=== Animal 型の配列 ===");
const allAnimals: Animal[] = [dog, cat, strayDog, strayCat];
for (const animal of allAnimals) {
  console.log(`${animal.getInfo()} は ${animal.getType()} です`);
}

// abstract クラスは直接 new できないことを確認
// const animal = new Animal("テスト", 1); // コンパイルエラー！
