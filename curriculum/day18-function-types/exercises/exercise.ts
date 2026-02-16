// ==========================================
// Day 18: 関数の型 - 演習
// ==========================================
// 様々な型付き関数を書こう！
// 実行: npx tsx exercises/exercise.ts
// ==========================================

// ==========================================
// パート1: 挨拶関数を作ろう
// ==========================================

// TODO: 挨拶関数を完成させてください
// 引数:
//   - name: string（必須）
//   - greeting: string（オプショナル、デフォルト値 "こんにちは"）
//   - times: number（オプショナル、デフォルト値 1）
// 戻り値: string（挨拶をtimes回繰り返した文字列）
// 例: greet("田中") → "こんにちは、田中さん！"
// 例: greet("田中", "おはよう", 2) → "おはよう、田中さん！おはよう、田中さん！"

function greet(name, greeting, times) {
  // TODO: 実装してください
}

console.log("=== パート1: 挨拶関数 ===");
// TODO: 以下のコメントを外して動作確認してください
// console.log(greet("田中"));
// console.log(greet("佐藤", "おはよう"));
// console.log(greet("鈴木", "やあ", 3));
console.log("");

// ==========================================
// パート2: 計算関数を作ろう
// ==========================================

// TODO: 関数型を定義してください
// Calculator型: 2つのnumberを受け取り、numberを返す関数の型

// TODO: Calculator型を使って4つの計算関数を作成してください
// add: 足し算
// subtract: 引き算
// multiply: 掛け算
// divide: 割り算（0で割る場合は0を返す）

// TODO: 計算を実行する関数を作成してください
// 引数:
//   - a: number
//   - b: number
//   - operation: Calculator型
// 戻り値: number
function executeCalculation(a, b, operation) {
  // TODO: 実装してください
}

console.log("=== パート2: 計算関数 ===");
// TODO: 以下のコメントを外して動作確認してください
// console.log(`10 + 3 = ${executeCalculation(10, 3, add)}`);
// console.log(`10 - 3 = ${executeCalculation(10, 3, subtract)}`);
// console.log(`10 * 3 = ${executeCalculation(10, 3, multiply)}`);
// console.log(`10 / 3 = ${executeCalculation(10, 3, divide)}`);
// console.log(`10 / 0 = ${executeCalculation(10, 0, divide)}`);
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

// TODO: 商品をフィルタする関数を作成してください
// 引数:
//   - items: [string, number][]（商品名と価格のタプル配列）
//   - predicate: (item: [string, number]) => boolean（フィルタ条件）
// 戻り値: [string, number][]（条件に合う商品の配列）
function filterProducts(items, predicate) {
  // TODO: 実装してください
}

// TODO: 商品情報を表示する関数を作成してください
// 引数: product: [string, number]
// 戻り値: void
function displayProduct(product) {
  // TODO: "商品名: 価格円" の形式で表示してください
}

console.log("=== パート3: フィルタ関数 ===");
// TODO: 以下のコメントを外して動作確認してください

// 200円以下の商品
// console.log("--- 200円以下の商品 ---");
// const cheapProducts = filterProducts(products, (item) => item[1] <= 200);
// cheapProducts.forEach(displayProduct);

// 名前が3文字以上の商品
// console.log("--- 名前が3文字以上の商品 ---");
// const longNameProducts = filterProducts(products, (item) => item[0].length >= 3);
// longNameProducts.forEach(displayProduct);

console.log("");

// ==========================================
// パート4: 関数を組み合わせよう
// ==========================================

// TODO: 数値の配列を変換する関数を作成してください
// 引数:
//   - numbers: number[]
//   - transformer: (n: number) => number（変換関数）
// 戻り値: number[]
function transformNumbers(numbers, transformer) {
  // TODO: 実装してください
}

// TODO: 変換結果を表示する関数を作成してください
// 引数:
//   - label: string（ラベル）
//   - numbers: number[]
// 戻り値: void
function showResult(label, numbers) {
  // TODO: "ラベル: [数値の配列]" の形式で表示してください
}

const numbers: number[] = [1, 2, 3, 4, 5];

console.log("=== パート4: 関数の組み合わせ ===");
// TODO: 以下のコメントを外して動作確認してください
// showResult("元の配列", numbers);
// showResult("2倍", transformNumbers(numbers, (n) => n * 2));
// showResult("二乗", transformNumbers(numbers, (n) => n ** 2));
// showResult("+10", transformNumbers(numbers, (n) => n + 10));
console.log("");

console.log("全ての演習が完了しました！");
