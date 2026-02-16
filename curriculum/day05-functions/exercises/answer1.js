// ============================================
// Day 5 演習: 便利な計算関数を作ろう（模範解答）
// ============================================
// 実行方法: node exercises/answer1.js
// ============================================

// ===========================
// Part A: 税込価格を計算する関数
// ===========================

// --- function 宣言バージョン ---
function calculatePriceWithTax(price, taxRate = 0.1) {
  // 税込価格を計算して四捨五入
  const priceWithTax = price * (1 + taxRate);
  return Math.round(priceWithTax);
}

// --- アロー関数バージョン ---
const calculatePriceWithTaxArrow = (price, taxRate = 0.1) => {
  return Math.round(price * (1 + taxRate));
};

// さらに短く書くこともできる（1行バージョン）
const calcTax = (price, taxRate = 0.1) => Math.round(price * (1 + taxRate));

// テスト
console.log("=== 税込価格の計算 ===");
console.log(`1000円（税率10%）: ${calculatePriceWithTax(1000)}円`);       // 1100
console.log(`1000円（税率8%）:  ${calculatePriceWithTax(1000, 0.08)}円`); // 1080
console.log(`298円（税率10%）:  ${calculatePriceWithTax(298)}円`);        // 328
console.log(`550円（税率10%）:  ${calculatePriceWithTax(550)}円`);        // 605

// アロー関数バージョンのテスト
console.log("\n--- アロー関数バージョン ---");
console.log(`1000円（税率10%）: ${calculatePriceWithTaxArrow(1000)}円`);  // 1100
console.log(`1000円（税率10%）: ${calcTax(1000)}円`);                     // 1100

// お買い物シミュレーション
console.log("\n--- お買い物シミュレーション ---");
const items = [
  { name: "りんご", price: 150 },
  { name: "パン", price: 250 },
  { name: "牛乳", price: 198 },
];

let totalWithTax = 0;
for (const item of items) {
  const priceWithTax = calculatePriceWithTax(item.price);
  totalWithTax += priceWithTax;
  console.log(`${item.name}: ${item.price}円 → 税込${priceWithTax}円`);
}
console.log(`合計（税込）: ${totalWithTax}円`);

// ===========================
// Part B: BMIを計算する関数
// ===========================

console.log("\n=== BMI計算 ===");

// BMI計算関数
function calculateBMI(weight, height) {
  // cm を m に変換
  const heightInMeters = height / 100;
  // BMI = 体重(kg) / 身長(m)の2乗
  const bmi = weight / (heightInMeters * heightInMeters);
  // 小数点第1位まで（文字列として返る）
  return bmi.toFixed(1);
}

// BMI判定関数
function getBMICategory(bmi) {
  if (bmi < 18.5) {
    return "やせ型";
  } else if (bmi < 25) {
    return "普通体重";
  } else {
    return "肥満気味";
  }
}

// テスト
const bmi1 = calculateBMI(60, 170);
const category1 = getBMICategory(Number(bmi1));
console.log(`体重60kg, 身長170cm → BMI: ${bmi1} → ${category1}`);

const bmi2 = calculateBMI(80, 175);
const category2 = getBMICategory(Number(bmi2));
console.log(`体重80kg, 身長175cm → BMI: ${bmi2} → ${category2}`);

const bmi3 = calculateBMI(45, 160);
const category3 = getBMICategory(Number(bmi3));
console.log(`体重45kg, 身長160cm → BMI: ${bmi3} → ${category3}`);

// --- ボーナス: 複数の人のデータを処理 ---

console.log("\n=== 複数人のBMI判定 ===");

// 複数人のデータ（配列はDay 6で詳しく学びます）
const people = [
  { name: "太郎", weight: 65, height: 172 },
  { name: "花子", weight: 52, height: 158 },
  { name: "次郎", weight: 88, height: 180 },
  { name: "美咲", weight: 48, height: 162 },
];

for (const person of people) {
  const bmi = calculateBMI(person.weight, person.height);
  const category = getBMICategory(Number(bmi));
  console.log(
    `${person.name}さん: 体重${person.weight}kg, 身長${person.height}cm → BMI ${bmi}（${category}）`
  );
}

// --- おまけ: 両方の関数をアロー関数で書き直す ---

console.log("\n=== アロー関数バージョン ===");

const calcBMI = (weight, height) => (weight / ((height / 100) ** 2)).toFixed(1);
const getBMICat = (bmi) => bmi < 18.5 ? "やせ型" : bmi < 25 ? "普通体重" : "肥満気味";

const testBmi = calcBMI(70, 175);
console.log(`BMI: ${testBmi} → ${getBMICat(Number(testBmi))}`);
