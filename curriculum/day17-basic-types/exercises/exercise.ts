// ==========================================
// Day 17: 基本の型 - 演習
// ==========================================
// 学生の成績管理システムを作ろう！
// 実行: npx tsx exercises/exercise.ts
// ==========================================

// ==========================================
// パート1: 基本の型を使おう
// ==========================================

// TODO: 以下の変数に適切な型注釈を追加してください
let schoolName = "TypeScript学園";
let studentCount = 120;
let isOpen = true;

// TODO: 科目名の配列に型注釈を追加してください
let subjects = ["数学", "英語", "国語", "理科", "社会"];

// TODO: 各科目の満点の配列に型注釈を追加してください
let maxScores = [100, 100, 100, 100, 100];

console.log("=== パート1: 基本の型 ===");
console.log(`学校名: ${schoolName}`);
console.log(`生徒数: ${studentCount}人`);
console.log(`開校中: ${isOpen}`);
console.log(`科目: ${subjects.join(", ")}`);
console.log("");

// ==========================================
// パート2: タプルで成績データを作ろう
// ==========================================

// TODO: 学生1人分の成績をタプルで定義してください
// 形式: [名前(string), 科目(string), 点数(number)]
// 型注釈を追加してください

let record1 = ["田中太郎", "数学", 85];
let record2 = ["田中太郎", "英語", 72];
let record3 = ["佐藤花子", "数学", 95];
let record4 = ["佐藤花子", "英語", 88];
let record5 = ["鈴木一郎", "数学", 60];
let record6 = ["鈴木一郎", "英語", 45];

// TODO: 上記のタプルを配列にまとめてください
// 型注釈も付けてください（タプルの配列型）
let allRecords = [record1, record2, record3, record4, record5, record6];

console.log("=== パート2: タプルで成績管理 ===");
console.log(`全成績データ数: ${allRecords.length}件`);
console.log("");

// ==========================================
// パート3: 成績を集計する関数を作ろう
// ==========================================

// TODO: 特定の学生の成績を取得する関数を作成してください
// 引数: records（タプルの配列）、studentName（string）
// 戻り値: タプルの配列（該当学生の成績のみ）
function getStudentRecords(records, studentName) {
  // TODO: filterを使って該当学生の成績だけを返してください
}

// TODO: 成績の平均点を計算する関数を作成してください
// 引数: records（タプルの配列）
// 戻り値: number（平均点）
function calculateAverage(records) {
  // TODO: reduceを使って合計を計算し、件数で割ってください
}

// TODO: 成績を表示する関数を作成してください
// 引数: record（タプル1つ）
// 戻り値: void
function displayRecord(record) {
  // TODO: "名前 - 科目: 点数点" の形式で表示してください
}

// 確認用
console.log("=== パート3: 成績の集計 ===");

// TODO: 以下のコメントを外して動作確認してください
// const tanakaRecords = getStudentRecords(allRecords, "田中太郎");
// console.log("田中太郎の成績:");
// tanakaRecords.forEach(displayRecord);
// console.log(`平均点: ${calculateAverage(tanakaRecords)}点`);
// console.log("");

// const satoRecords = getStudentRecords(allRecords, "佐藤花子");
// console.log("佐藤花子の成績:");
// satoRecords.forEach(displayRecord);
// console.log(`平均点: ${calculateAverage(satoRecords)}点`);

console.log("");

// ==========================================
// パート4: unknownとvoidを理解しよう
// ==========================================

// TODO: 以下の関数にvoid型の戻り値を追加してください
function logInfo(message: string) {
  console.log(`[INFO] ${message}`);
}

// TODO: unknown型の値を安全に使う関数を作成してください
// 引数: value (unknown型)
// 戻り値: string
// - valueがstringなら、そのまま返す
// - valueがnumberなら、文字列に変換して返す
// - それ以外なら、"不明な値" を返す
function safeToString(value: unknown): string {
  // TODO: typeofを使って型チェックをしてから値を使ってください
  return "不明な値";
}

console.log("=== パート4: unknownとvoid ===");
logInfo("テストメッセージ");
console.log(safeToString("こんにちは"));  // "こんにちは"
console.log(safeToString(42));            // "42"
console.log(safeToString(true));          // "不明な値"
console.log("");

console.log("全ての演習が完了しました！");
