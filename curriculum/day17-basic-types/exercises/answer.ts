// ==========================================
// Day 17: 基本の型 - 模範解答
// ==========================================
// 実行: npx tsx exercises/answer.ts
// ==========================================

// ==========================================
// パート1: 基本の型を使おう
// ==========================================

let schoolName: string = "TypeScript学園";
let studentCount: number = 120;
let isOpen: boolean = true;

// 科目名の配列
let subjects: string[] = ["数学", "英語", "国語", "理科", "社会"];

// 各科目の満点の配列
let maxScores: number[] = [100, 100, 100, 100, 100];

console.log("=== パート1: 基本の型 ===");
console.log(`学校名: ${schoolName}`);
console.log(`生徒数: ${studentCount}人`);
console.log(`開校中: ${isOpen}`);
console.log(`科目: ${subjects.join(", ")}`);
console.log("");

// ==========================================
// パート2: タプルで成績データを作ろう
// ==========================================

// 学生1人分の成績をタプルで定義
// [名前, 科目, 点数]
let record1: [string, string, number] = ["田中太郎", "数学", 85];
let record2: [string, string, number] = ["田中太郎", "英語", 72];
let record3: [string, string, number] = ["佐藤花子", "数学", 95];
let record4: [string, string, number] = ["佐藤花子", "英語", 88];
let record5: [string, string, number] = ["鈴木一郎", "数学", 60];
let record6: [string, string, number] = ["鈴木一郎", "英語", 45];

// タプルの配列にまとめる
let allRecords: [string, string, number][] = [
  record1,
  record2,
  record3,
  record4,
  record5,
  record6,
];

console.log("=== パート2: タプルで成績管理 ===");
console.log(`全成績データ数: ${allRecords.length}件`);
console.log("");

// ==========================================
// パート3: 成績を集計する関数を作ろう
// ==========================================

// 特定の学生の成績を取得する関数
function getStudentRecords(
  records: [string, string, number][],
  studentName: string
): [string, string, number][] {
  return records.filter((record) => record[0] === studentName);
}

// 成績の平均点を計算する関数
function calculateAverage(records: [string, string, number][]): number {
  if (records.length === 0) return 0;
  const total = records.reduce((sum, record) => sum + record[2], 0);
  return total / records.length;
}

// 成績を表示する関数
function displayRecord(record: [string, string, number]): void {
  console.log(`  ${record[0]} - ${record[1]}: ${record[2]}点`);
}

// 確認用
console.log("=== パート3: 成績の集計 ===");

const tanakaRecords = getStudentRecords(allRecords, "田中太郎");
console.log("田中太郎の成績:");
tanakaRecords.forEach(displayRecord);
console.log(`平均点: ${calculateAverage(tanakaRecords)}点`);
console.log("");

const satoRecords = getStudentRecords(allRecords, "佐藤花子");
console.log("佐藤花子の成績:");
satoRecords.forEach(displayRecord);
console.log(`平均点: ${calculateAverage(satoRecords)}点`);

console.log("");

// ==========================================
// パート4: unknownとvoidを理解しよう
// ==========================================

// void型の戻り値を持つ関数
function logInfo(message: string): void {
  console.log(`[INFO] ${message}`);
}

// unknown型の値を安全に文字列に変換する関数
function safeToString(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }
  if (typeof value === "number") {
    return String(value);
  }
  return "不明な値";
}

console.log("=== パート4: unknownとvoid ===");
logInfo("テストメッセージ");
console.log(safeToString("こんにちは")); // "こんにちは"
console.log(safeToString(42)); // "42"
console.log(safeToString(true)); // "不明な値"
console.log("");

console.log("全ての演習が完了しました！");
