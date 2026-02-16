// ============================================
// Day 5 演習: 便利な計算関数を作ろう
// ============================================
// 税込価格の計算とBMI計算の関数を作ろう！
//
// 実行方法: node exercises/exercise1.js
// ============================================

// ===========================
// Part A: 税込価格を計算する関数
// ===========================

// --- ステップ1: 関数を定義しよう ---

// TODO: calculatePriceWithTax(price, taxRate) 関数を作ろう
// - price: 税抜き価格（数値）
// - taxRate: 税率（デフォルト値 0.1 = 10%）
// - 戻り値: 税込価格（四捨五入した整数）
//
// ヒント:
//   function calculatePriceWithTax(price, taxRate = 0.1) {
//     // 税込価格を計算
//     // Math.round() で四捨五入
//     // return で結果を返す
//   }


// --- ステップ2: 関数をテストしよう ---

// TODO: いろんな値で動作確認しよう
// console.log(calculatePriceWithTax(1000));       // 期待値: 1100（税率10%）
// console.log(calculatePriceWithTax(1000, 0.08)); // 期待値: 1080（税率8%）
// console.log(calculatePriceWithTax(298));         // 期待値: 328（税率10%）


// --- ステップ3: アロー関数でも書いてみよう ---

// TODO: 同じ機能をアロー関数で書いてみよう
// const calculatePriceWithTaxArrow = (price, taxRate = 0.1) => ...


// ===========================
// Part B: BMIを計算する関数
// ===========================

// --- ステップ1: BMI計算関数を定義しよう ---

// TODO: calculateBMI(weight, height) 関数を作ろう
// - weight: 体重（kg）
// - height: 身長（cm）← cm で受け取って関数内で m に変換する
// - 戻り値: BMI値（小数点第1位まで）
//
// BMIの計算式: 体重(kg) ÷ (身長(m) × 身長(m))
//
// ヒント:
//   function calculateBMI(weight, height) {
//     // cm を m に変換: height / 100
//     // BMI を計算
//     // toFixed(1) で小数点第1位まで
//     // return で結果を返す
//   }


// --- ステップ2: BMI判定関数を作ろう ---

// TODO: getBMICategory(bmi) 関数を作ろう
// - bmi: BMI値（数値）
// - 戻り値: 判定結果（文字列）
//   - 18.5 未満    → "やせ型"
//   - 18.5 以上 25 未満 → "普通体重"
//   - 25 以上      → "肥満気味"


// --- ステップ3: 関数を組み合わせて使おう ---

// TODO: BMI を計算して判定結果を表示しよう
// 例:
//   const bmi = calculateBMI(60, 170);
//   const category = getBMICategory(Number(bmi));
//   console.log(`BMI: ${bmi} → ${category}`);


// --- ボーナス: 複数の人のデータを処理してみよう ---

// TODO（任意）: 3人分の身長・体重データでBMIを計算して表示しよう
// ヒント: Day 4 で学んだループも使ってみよう
