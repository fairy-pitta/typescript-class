// ============================================
// Day 3 演習: 成績判定プログラム（模範解答）
// ============================================
// 実行方法: node exercises/answer1.js
// ============================================

// --- ステップ1: 点数を変数に格納しよう ---

const score = 85;

// --- ステップ2 & 3: if/else で成績を判定して表示しよう ---

// 成績を格納する変数（後で値を入れるので let を使う）
let grade;

if (score >= 90) {
  grade = "A";
  console.log("素晴らしい！");
} else if (score >= 70) {
  grade = "B";
  console.log("よくできました！");
} else if (score >= 50) {
  grade = "C";
  console.log("もう少し頑張ろう！");
} else {
  grade = "D";
  console.log("再テストが必要です。");
}

console.log(`あなたの点数は${score}点です。成績は${grade}です。`);

// --- ステップ4: 合格/不合格を判定しよう ---

// 三項演算子を使って1行で合格/不合格を判定
const result = score >= 50 ? "合格" : "不合格";
console.log(`判定: ${result}`);

// --- ボーナス: 複数の科目を判定してみよう ---

console.log("\n=== 複数科目の成績判定 ===");

const math = 92;
const english = 68;
const japanese = 75;

// 各科目の成績を判定する関数的な処理
// （関数は Day 5 で学ぶので、ここでは繰り返しで書く）

// 数学
let mathGrade;
if (math >= 90) {
  mathGrade = "A";
} else if (math >= 70) {
  mathGrade = "B";
} else if (math >= 50) {
  mathGrade = "C";
} else {
  mathGrade = "D";
}
console.log(`数学: ${math}点 → 成績${mathGrade}`);

// 英語
let englishGrade;
if (english >= 90) {
  englishGrade = "A";
} else if (english >= 70) {
  englishGrade = "B";
} else if (english >= 50) {
  englishGrade = "C";
} else {
  englishGrade = "D";
}
console.log(`英語: ${english}点 → 成績${englishGrade}`);

// 国語
let japaneseGrade;
if (japanese >= 90) {
  japaneseGrade = "A";
} else if (japanese >= 70) {
  japaneseGrade = "B";
} else if (japanese >= 50) {
  japaneseGrade = "C";
} else {
  japaneseGrade = "D";
}
console.log(`国語: ${japanese}点 → 成績${japaneseGrade}`);

// 平均点を計算
const average = (math + english + japanese) / 3;
console.log(`\n3科目の平均点: ${average.toFixed(1)}点`);

// 平均点の成績
let averageGrade;
if (average >= 90) {
  averageGrade = "A";
} else if (average >= 70) {
  averageGrade = "B";
} else if (average >= 50) {
  averageGrade = "C";
} else {
  averageGrade = "D";
}
console.log(`平均の成績: ${averageGrade}`);

// 全科目合格かどうか（&&を使う）
const allPassed = math >= 50 && english >= 50 && japanese >= 50;
console.log(`全科目合格: ${allPassed ? "はい" : "いいえ"}`);
