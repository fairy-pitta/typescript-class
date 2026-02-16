// ==========================================
// Day 16: TypeScriptとは - 演習
// ==========================================
// JavaScriptのコードをTypeScriptに変換しよう！
// 実行: npx tsx exercises/exercise.ts
// ==========================================

// ==========================================
// パート1: 変数に型注釈を付けよう
// ==========================================
// 以下のJavaScript風のコードに型注釈（: string, : number, : boolean）を追加してください

// TODO: 型注釈を追加してください
let productName = "ノートパソコン";
let price = 89800;
let inStock = true;
let category = "電子機器";
let rating = 4.5;

// 確認用（変更不要）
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
// 以下の関数に引数の型と戻り値の型を追加してください

// TODO: 引数と戻り値に型注釈を追加してください
function calculateTax(price, taxRate) {
  return price * taxRate;
}

// TODO: 引数と戻り値に型注釈を追加してください
function formatPrice(price, currency) {
  return `${currency}${price.toLocaleString()}`;
}

// TODO: 引数と戻り値に型注釈を追加してください
function isExpensive(price, threshold) {
  return price >= threshold;
}

// 確認用（変更不要）
console.log("=== パート2: 関数の型注釈 ===");
const tax = calculateTax(89800, 0.1);
console.log(`税額: ${tax}円`);
console.log(`表示価格: ${formatPrice(89800, "¥")}`);
console.log(`高額商品？: ${isExpensive(89800, 50000)}`);
console.log("");

// ==========================================
// パート3: 型エラーを修正しよう
// ==========================================
// 以下のコードには型エラーがあります。正しく修正してください

let studentName: string = 123;          // TODO: 修正してください
let studentAge: number = "二十歳";       // TODO: 修正してください
let isEnrolled: boolean = "true";        // TODO: 修正してください

// TODO: この関数の呼び出しにも型エラーがあります。修正してください
function createStudent(name: string, age: number, enrolled: boolean): string {
  const status = enrolled ? "在籍中" : "休学中";
  return `${name}（${age}歳）- ${status}`;
}

// 下の行の引数を正しい型に修正してください
const studentInfo = createStudent(456, "20", 1);

// 確認用（変更不要）
console.log("=== パート3: 型エラーの修正 ===");
console.log(`名前: ${studentName}`);
console.log(`年齢: ${studentAge}`);
console.log(`在籍: ${isEnrolled}`);
console.log(`学生情報: ${studentInfo}`);
console.log("");

// ==========================================
// パート4: 自分で型付きコードを書いてみよう
// ==========================================
// 以下の指示に従って、型注釈付きのコードを自分で書いてください

// TODO: 本の情報を格納する変数を3つ作成してください
// - bookTitle (string型): 好きな本のタイトル
// - bookPages (number型): ページ数
// - isRead (boolean型): 読んだかどうか

// TODO: 本の情報を表示する関数 displayBook を作成してください
// - 引数: title (string), pages (number), read (boolean)
// - 戻り値: string
// - 戻り値の形式: "「タイトル」（ページ数ページ）- 読了/未読"

// 確認用
console.log("=== パート4: 自分で書いてみよう ===");
// TODO: 以下のコメントを外して実行してください
// console.log(displayBook(bookTitle, bookPages, isRead));

console.log("");
console.log("全ての演習が完了しました！");
