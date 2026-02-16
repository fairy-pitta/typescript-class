// ============================================
// Day 11 演習: 配列の高階関数（模範解答）
// ============================================
// 実行: node exercises/answer1.js
// ============================================

// --- 商品データ ---
const products = [
  { name: "ノートPC", price: 80000, category: "PC" },
  { name: "マウス", price: 3000, category: "周辺機器" },
  { name: "キーボード", price: 12000, category: "周辺機器" },
  { name: "モニター", price: 45000, category: "PC" },
  { name: "USBケーブル", price: 500, category: "周辺機器" },
  { name: "Webカメラ", price: 8000, category: "周辺機器" },
  { name: "ヘッドセット", price: 6000, category: "周辺機器" },
  { name: "外付けSSD", price: 15000, category: "ストレージ" },
];

// ============================================
// 問題1: filter - 1000円以上の商品を抽出する
// ============================================
const expensiveProducts = products.filter((product) => product.price >= 1000);

console.log("--- 問題1: 1000円以上の商品 ---");
console.log(expensiveProducts);

// ============================================
// 問題2: map - 税込価格に変換する
// ============================================
const taxIncludedProducts = products.map((product) => ({
  name: product.name,
  price: product.price * 1.1,
  category: product.category,
}));

console.log("\n--- 問題2: 税込価格の商品リスト ---");
console.log(taxIncludedProducts);

// ============================================
// 問題3: reduce - 合計金額を計算する
// ============================================
const totalPrice = products.reduce((acc, product) => acc + product.price, 0);

console.log("\n--- 問題3: 合計金額 ---");
console.log(`合計: ${totalPrice}円`);

// ============================================
// 問題4: find - 特定の商品を検索する
// ============================================
const monitor = products.find((product) => product.name === "モニター");

console.log("\n--- 問題4: 商品検索 ---");
console.log(monitor);

const tablet = products.find((product) => product.name === "タブレット");

console.log(tablet);

// ============================================
// 問題5: some / every - 条件チェック
// ============================================
const hasExpensive = products.some((product) => product.price >= 50000);

console.log("\n--- 問題5: 条件チェック ---");
console.log(`50000円以上の商品がある: ${hasExpensive}`);

const allAbove100 = products.every((product) => product.price >= 100);

console.log(`すべて100円以上: ${allAbove100}`);

// ============================================
// 問題6: メソッドチェーン（まとめ問題）
// ============================================
const totalWithTax = products
  .filter((product) => product.price >= 1000)     // 1. 1000円以上を抽出
  .map((product) => ({ ...product, price: product.price * 1.1 }))  // 2. 税込に変換
  .reduce((acc, product) => acc + product.price, 0); // 3. 合計を計算

console.log("\n--- 問題6: メソッドチェーン ---");
console.log(`1000円以上の商品の税込合計: ${totalWithTax}円`);

// ============================================
// ボーナス問題: カテゴリ別の商品数を集計
// ============================================
const categoryCount = products.reduce((acc, product) => {
  acc[product.category] = (acc[product.category] || 0) + 1;
  return acc;
}, {});

console.log("\n--- ボーナス: カテゴリ別商品数 ---");
console.log(categoryCount);
