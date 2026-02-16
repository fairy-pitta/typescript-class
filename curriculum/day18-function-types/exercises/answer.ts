// ==========================================
// Day 18: 関数の型 - 模範解答
// ==========================================
// 実行: npx tsx exercises/answer.ts
// ==========================================

// ==========================================
// パート1: 挨拶関数を作ろう
// ==========================================

// デフォルト引数を使った挨拶関数
function greet(
  name: string,
  greeting: string = "こんにちは",
  times: number = 1
): string {
  const message = `${greeting}、${name}さん！`;
  return message.repeat(times);
}

console.log("=== パート1: 挨拶関数 ===");
console.log(greet("田中"));
console.log(greet("佐藤", "おはよう"));
console.log(greet("鈴木", "やあ", 3));
console.log("");

// ==========================================
// パート2: 計算関数を作ろう
// ==========================================

// 関数型の定義
type Calculator = (a: number, b: number) => number;

// 4つの計算関数
const add: Calculator = (a, b) => a + b;
const subtract: Calculator = (a, b) => a - b;
const multiply: Calculator = (a, b) => a * b;
const divide: Calculator = (a, b) => (b === 0 ? 0 : a / b);

// 計算を実行する関数
function executeCalculation(
  a: number,
  b: number,
  operation: Calculator
): number {
  return operation(a, b);
}

console.log("=== パート2: 計算関数 ===");
console.log(`10 + 3 = ${executeCalculation(10, 3, add)}`);
console.log(`10 - 3 = ${executeCalculation(10, 3, subtract)}`);
console.log(`10 * 3 = ${executeCalculation(10, 3, multiply)}`);
console.log(`10 / 3 = ${executeCalculation(10, 3, divide)}`);
console.log(`10 / 0 = ${executeCalculation(10, 0, divide)}`);
console.log("");

// ==========================================
// パート3: フィルタ関数を作ろう
// ==========================================

// 商品データ
const products: [string, number][] = [
  ["りんご", 150],
  ["バナナ", 100],
  ["ぶどう", 500],
  ["みかん", 80],
  ["メロン", 3000],
  ["いちご", 400],
  ["キウイ", 200],
];

// 商品をフィルタする関数
function filterProducts(
  items: [string, number][],
  predicate: (item: [string, number]) => boolean
): [string, number][] {
  return items.filter(predicate);
}

// 商品情報を表示する関数
function displayProduct(product: [string, number]): void {
  console.log(`  ${product[0]}: ${product[1]}円`);
}

console.log("=== パート3: フィルタ関数 ===");

// 200円以下の商品
console.log("--- 200円以下の商品 ---");
const cheapProducts = filterProducts(products, (item) => item[1] <= 200);
cheapProducts.forEach(displayProduct);

// 名前が3文字以上の商品
console.log("--- 名前が3文字以上の商品 ---");
const longNameProducts = filterProducts(
  products,
  (item) => item[0].length >= 3
);
longNameProducts.forEach(displayProduct);

console.log("");

// ==========================================
// パート4: 関数を組み合わせよう
// ==========================================

// 数値の配列を変換する関数
function transformNumbers(
  numbers: number[],
  transformer: (n: number) => number
): number[] {
  return numbers.map(transformer);
}

// 変換結果を表示する関数
function showResult(label: string, numbers: number[]): void {
  console.log(`${label}: [${numbers.join(", ")}]`);
}

const numbers: number[] = [1, 2, 3, 4, 5];

console.log("=== パート4: 関数の組み合わせ ===");
showResult("元の配列", numbers);
showResult("2倍", transformNumbers(numbers, (n) => n * 2));
showResult("二乗", transformNumbers(numbers, (n) => n ** 2));
showResult("+10", transformNumbers(numbers, (n) => n + 10));
console.log("");

console.log("全ての演習が完了しました！");
