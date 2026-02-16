// ============================================
// Day 13 演習: モジュール（メインファイル - 模範解答）
// ============================================
// 実行: node exercises/answer1.js
// ※ answer-utils.js をインポートしています
// ============================================

// デフォルトエクスポートと名前付きエクスポートを同時にインポート
import calculateTax, {
  add,
  subtract,
  multiply,
  divide,
  VERSION,
  TAX_RATE,
} from "./answer-utils.js";

// --- 計算関数のテスト ---
console.log("--- 計算関数のテスト ---");
console.log(`3 + 5 = ${add(3, 5)}`);           // 8
console.log(`10 - 3 = ${subtract(10, 3)}`);     // 7
console.log(`4 * 6 = ${multiply(4, 6)}`);       // 24
console.log(`15 / 3 = ${divide(15, 3)}`);       // 5
console.log(`10 / 0 = ${divide(10, 0)}`);       // エラー: 0で割れません

// --- 税込計算のテスト ---
console.log("\n--- 税込計算のテスト ---");
console.log(`1000円の税込: ${calculateTax(1000)}円`);        // 1100円
console.log(`2980円の税込: ${calculateTax(2980)}円`);        // 3278円
console.log(`1000円の8%税込: ${calculateTax(1000, 0.08)}円`); // 1080円

// --- 定数のテスト ---
console.log("\n--- 定数のテスト ---");
console.log(`バージョン: ${VERSION}`);   // 1.0.0
console.log(`税率: ${TAX_RATE}`);        // 0.1

// --- ボーナス: * で全部インポート ---
// import * as math from "./answer-utils.js";
// のように書くと、名前空間でアクセスできます
// console.log(math.add(1, 2));       // 3
// console.log(math.default(1000));   // 1100（デフォルトエクスポートは .default でアクセス）
