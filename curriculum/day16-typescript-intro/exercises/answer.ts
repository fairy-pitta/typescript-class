// ==========================================
// Day 16: TypeScriptとは - 模範解答
// ==========================================
// 実行: npx tsx exercises/answer.ts
// ==========================================

// ==========================================
// パート1: 変数に型注釈を付けよう
// ==========================================
// 各変数に適切な型注釈を追加

let productName: string = "ノートパソコン";
let price: number = 89800;
let inStock: boolean = true;
let category: string = "電子機器";
let rating: number = 4.5;

// 確認用
console.log("=== パート1: 変数の型注釈 ===");
console.log(`商品名: ${productName}`);
console.log(`価格: ${price}円`);
console.log(`在庫あり: ${inStock}`);
console.log(`カテゴリ: ${category}`);
console.log(`評価: ${rating}`);
console.log("");

// ==========================================
// パート2: 関数に型注釈を付けよう
// ==========================================

// 税額を計算する関数
function calculateTax(price: number, taxRate: number): number {
  return price * taxRate;
}

// 価格をフォーマットする関数
function formatPrice(price: number, currency: string): string {
  return `${currency}${price.toLocaleString()}`;
}

// 高額かどうかを判定する関数
function isExpensive(price: number, threshold: number): boolean {
  return price >= threshold;
}

// 確認用
console.log("=== パート2: 関数の型注釈 ===");
const tax: number = calculateTax(89800, 0.1);
console.log(`税額: ${tax}円`);
console.log(`表示価格: ${formatPrice(89800, "¥")}`);
console.log(`高額商品？: ${isExpensive(89800, 50000)}`);
console.log("");

// ==========================================
// パート3: 型エラーを修正しよう
// ==========================================
// 各変数に正しい型の値を代入

let studentName: string = "山田太郎";   // 数値→文字列に修正
let studentAge: number = 20;            // 文字列→数値に修正
let isEnrolled: boolean = true;         // 文字列→真偽値に修正

// 関数の定義（変更なし）
function createStudent(name: string, age: number, enrolled: boolean): string {
  const status = enrolled ? "在籍中" : "休学中";
  return `${name}（${age}歳）- ${status}`;
}

// 正しい型の引数で呼び出し
const studentInfo: string = createStudent("山田太郎", 20, true);

// 確認用
console.log("=== パート3: 型エラーの修正 ===");
console.log(`名前: ${studentName}`);
console.log(`年齢: ${studentAge}`);
console.log(`在籍: ${isEnrolled}`);
console.log(`学生情報: ${studentInfo}`);
console.log("");

// ==========================================
// パート4: 自分で型付きコードを書いてみよう
// ==========================================

// 本の情報を格納する変数
let bookTitle: string = "吾輩は猫である";
let bookPages: number = 580;
let isRead: boolean = true;

// 本の情報を表示する関数
function displayBook(title: string, pages: number, read: boolean): string {
  const readStatus = read ? "読了" : "未読";
  return `「${title}」（${pages}ページ）- ${readStatus}`;
}

// 確認用
console.log("=== パート4: 自分で書いてみよう ===");
console.log(displayBook(bookTitle, bookPages, isRead));

console.log("");
console.log("全ての演習が完了しました！");
