// ============================================
// Day 23 演習: 図書館の蔵書管理システム（模範解答）
// ============================================
// 実行コマンド: npx tsx exercises/answer.ts
// ============================================

// ==========================================
// Step 1: 型定義
// ==========================================

// Day 20: Union型でステータスを定義
type BookStatus = "available" | "borrowed" | "reserved" | "maintenance";

// Day 19: interface で本の型を定義
interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  status: BookStatus;
  borrower?: string; // 任意プロパティ（貸出中のみ値が入る）
}

// Day 22: ジェネリクスで汎用的な検索結果型
type SearchResult<T> = {
  query: string;
  results: T[];
  totalCount: number;
};

// Day 20 + Day 22: discriminated union で操作結果を表現
type OperationResult =
  | { success: true; message: string }
  | { success: false; error: string };

// ==========================================
// Step 2: サンプルデータ
// ==========================================

const library: Book[] = [
  { id: 1, title: "TypeScript入門", author: "山田太郎", year: 2023, status: "available" },
  { id: 2, title: "JavaScript完全ガイド", author: "田中花子", year: 2022, status: "borrowed", borrower: "佐藤" },
  { id: 3, title: "Reactハンドブック", author: "鈴木一郎", year: 2024, status: "available" },
  { id: 4, title: "Node.js実践入門", author: "山田太郎", year: 2023, status: "maintenance" },
  { id: 5, title: "プログラミングTypeScript", author: "高橋次郎", year: 2021, status: "reserved" },
  { id: 6, title: "TypeScriptとReact", author: "田中花子", year: 2024, status: "available" },
];

// ==========================================
// Step 3: 検索関数
// ==========================================

// Day 18: 関数の型注釈
// タイトルまたは著者にqueryが含まれる本を検索する
function searchBooks(books: Book[], query: string): SearchResult<Book> {
  const lowerQuery = query.toLowerCase();
  const results = books.filter(
    (book) =>
      book.title.toLowerCase().includes(lowerQuery) ||
      book.author.toLowerCase().includes(lowerQuery)
  );

  return {
    query,
    results,
    totalCount: results.length,
  };
}

// IDで本を検索する
function findBookById(books: Book[], id: number): Book | undefined {
  return books.find((book) => book.id === id);
}

// ==========================================
// Step 4: 貸出・返却関数
// ==========================================

// Day 21: 型の絞り込みを使って安全にステータスを変更
function borrowBook(books: Book[], bookId: number, borrowerName: string): OperationResult {
  const book = findBookById(books, bookId);

  // 本が見つからない場合
  if (!book) {
    return { success: false, error: `ID: ${bookId} の本が見つかりません` };
  }

  // 利用可能でない場合
  if (book.status !== "available") {
    return {
      success: false,
      error: `「${book.title}」は現在 ${book.status} のため貸出できません`,
    };
  }

  // 貸出処理
  book.status = "borrowed";
  book.borrower = borrowerName;

  return {
    success: true,
    message: `「${book.title}」を ${borrowerName} さんに貸し出しました`,
  };
}

// 返却関数
function returnBook(books: Book[], bookId: number): OperationResult {
  const book = findBookById(books, bookId);

  // 本が見つからない場合
  if (!book) {
    return { success: false, error: `ID: ${bookId} の本が見つかりません` };
  }

  // 貸出中でない場合
  if (book.status !== "borrowed") {
    return {
      success: false,
      error: `「${book.title}」は貸出中ではありません（現在: ${book.status}）`,
    };
  }

  // 返却処理
  const previousBorrower = book.borrower;
  book.status = "available";
  book.borrower = undefined;

  return {
    success: true,
    message: `「${book.title}」が ${previousBorrower} さんから返却されました`,
  };
}

// ==========================================
// Step 5: 統計関数
// ==========================================

function getLibraryStats(books: Book[]): {
  total: number;
  available: number;
  borrowed: number;
  reserved: number;
  maintenance: number;
} {
  return {
    total: books.length,
    available: books.filter((b) => b.status === "available").length,
    borrowed: books.filter((b) => b.status === "borrowed").length,
    reserved: books.filter((b) => b.status === "reserved").length,
    maintenance: books.filter((b) => b.status === "maintenance").length,
  };
}

// ==========================================
// Step 6: 結果表示ヘルパー（Day 21: discriminated union の型絞り込み）
// ==========================================

function handleResult(result: OperationResult): void {
  if (result.success) {
    // result は { success: true; message: string } に絞り込まれる
    console.log(`[成功] ${result.message}`);
  } else {
    // result は { success: false; error: string } に絞り込まれる
    console.log(`[エラー] ${result.error}`);
  }
}

// ==========================================
// テスト用コード
// ==========================================

console.log("====================================");
console.log("  図書館蔵書管理システム");
console.log("====================================\n");

// --- 検索テスト ---
console.log("--- 検索: 'TypeScript' ---");
const tsBooks = searchBooks(library, "TypeScript");
console.log(`検索クエリ: "${tsBooks.query}", ヒット数: ${tsBooks.totalCount}`);
tsBooks.results.forEach((book) => {
  console.log(`  [${book.id}] ${book.title} / ${book.author} (${book.year}) - ${book.status}`);
});

console.log("\n--- 検索: '山田' ---");
const yamadaBooks = searchBooks(library, "山田");
console.log(`検索クエリ: "${yamadaBooks.query}", ヒット数: ${yamadaBooks.totalCount}`);
yamadaBooks.results.forEach((book) => {
  console.log(`  [${book.id}] ${book.title} / ${book.author} (${book.year}) - ${book.status}`);
});

// --- 貸出テスト ---
console.log("\n--- 貸出テスト ---");
handleResult(borrowBook(library, 3, "木村"));   // 成功するはず
handleResult(borrowBook(library, 2, "中村"));   // 既に貸出中
handleResult(borrowBook(library, 99, "田村"));  // 存在しない本

// --- 返却テスト ---
console.log("\n--- 返却テスト ---");
handleResult(returnBook(library, 2));  // 成功するはず（佐藤さんが借りていた本）
handleResult(returnBook(library, 1));  // 貸出中ではない

// --- 統計テスト ---
console.log("\n--- 蔵書統計 ---");
const stats = getLibraryStats(library);
console.log(`総冊数: ${stats.total}`);
console.log(`利用可能: ${stats.available}`);
console.log(`貸出中: ${stats.borrowed}`);
console.log(`予約済: ${stats.reserved}`);
console.log(`整備中: ${stats.maintenance}`);
