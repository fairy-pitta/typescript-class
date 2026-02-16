// ============================================
// Day 23 演習: 図書館の蔵書管理システム
// ============================================
// Day 16〜22 の総復習ミニプロジェクトです。
// TypeScriptの各概念を使って、蔵書管理システムを完成させましょう。
//
// 実行コマンド: npx tsx exercises/exercise.ts
// ============================================

// ==========================================
// Step 1: 型定義
// ==========================================

// TODO: BookStatus 型エイリアスを定義してください（Day 20: Union型）
// "available"（利用可能）, "borrowed"（貸出中）, "reserved"（予約済）, "maintenance"（整備中）
// type BookStatus = ...

// TODO: Book interface を定義してください（Day 19: interface）
// プロパティ:
//   id: number
//   title: string
//   author: string
//   year: number
//   status: BookStatus
//   borrower?: string（任意プロパティ。貸出中のときだけ値が入る）
// interface Book { ... }

// TODO: SearchResult<T> ジェネリック型を定義してください（Day 22: ジェネリクス）
// プロパティ:
//   query: string（検索クエリ）
//   results: T[]（検索結果の配列）
//   totalCount: number（結果の件数）
// type SearchResult<T> = ...

// TODO: OperationResult 型を定義してください（Day 20 + Day 22: discriminated union）
// 成功時: { success: true; message: string }
// 失敗時: { success: false; error: string }
// type OperationResult = ...

// ==========================================
// Step 2: サンプルデータ
// ==========================================

// TODO: 型定義が完了したら、以下のコメントを解除してください
// const library: Book[] = [
//   { id: 1, title: "TypeScript入門", author: "山田太郎", year: 2023, status: "available" },
//   { id: 2, title: "JavaScript完全ガイド", author: "田中花子", year: 2022, status: "borrowed", borrower: "佐藤" },
//   { id: 3, title: "Reactハンドブック", author: "鈴木一郎", year: 2024, status: "available" },
//   { id: 4, title: "Node.js実践入門", author: "山田太郎", year: 2023, status: "maintenance" },
//   { id: 5, title: "プログラミングTypeScript", author: "高橋次郎", year: 2021, status: "reserved" },
//   { id: 6, title: "TypeScriptとReact", author: "田中花子", year: 2024, status: "available" },
// ];

// ==========================================
// Step 3: 検索関数
// ==========================================

// TODO: searchBooks 関数を実装してください（Day 18: 関数の型）
// タイトルまたは著者に query が含まれる本を検索する
// 大文字小文字を区別しない
// 戻り値は SearchResult<Book>
//
// function searchBooks(books: Book[], query: string): SearchResult<Book> {
//   ...
// }

// TODO: findBookById 関数を実装してください
// IDで本を検索する。見つからなければ undefined を返す
//
// function findBookById(books: Book[], id: number): Book | undefined {
//   ...
// }

// ==========================================
// Step 4: 貸出・返却関数
// ==========================================

// TODO: borrowBook 関数を実装してください（Day 21: 型の絞り込み）
// - bookId で本を検索する
// - 本が見つからない場合はエラーを返す
// - status が "available" でない場合はエラーを返す
// - 成功したら status を "borrowed" に変更し、borrower を設定する
// 戻り値は OperationResult
//
// function borrowBook(books: Book[], bookId: number, borrowerName: string): OperationResult {
//   ...
// }

// TODO: returnBook 関数を実装してください
// - bookId で本を検索する
// - 本が見つからない場合はエラーを返す
// - status が "borrowed" でない場合はエラーを返す
// - 成功したら status を "available" に変更し、borrower を undefined にする
// 戻り値は OperationResult
//
// function returnBook(books: Book[], bookId: number): OperationResult {
//   ...
// }

// ==========================================
// Step 5: 統計関数
// ==========================================

// TODO: getLibraryStats 関数を実装してください
// 蔵書のステータスごとの冊数を集計して返す
// 戻り値: { total, available, borrowed, reserved, maintenance } の数値オブジェクト
//
// function getLibraryStats(books: Book[]): {
//   total: number;
//   available: number;
//   borrowed: number;
//   reserved: number;
//   maintenance: number;
// } {
//   ...
// }

// ==========================================
// Step 6: 結果表示ヘルパー（Day 21: discriminated union の型絞り込み）
// ==========================================

// TODO: handleResult 関数を実装してください
// OperationResult を受け取り、成功/失敗に応じてメッセージを表示する
//
// function handleResult(result: OperationResult): void {
//   if (result.success) {
//     console.log(`[成功] ${result.message}`);
//   } else {
//     console.log(`[エラー] ${result.error}`);
//   }
// }

// ==========================================
// テスト用コード
// ==========================================
// すべての関数が実装できたら、以下のコメントを解除して実行してみましょう。

// console.log("====================================");
// console.log("  図書館蔵書管理システム");
// console.log("====================================\n");
//
// // --- 検索テスト ---
// console.log("--- 検索: 'TypeScript' ---");
// const tsBooks = searchBooks(library, "TypeScript");
// console.log(`検索クエリ: "${tsBooks.query}", ヒット数: ${tsBooks.totalCount}`);
// tsBooks.results.forEach((book) => {
//   console.log(`  [${book.id}] ${book.title} / ${book.author} (${book.year}) - ${book.status}`);
// });
//
// console.log("\n--- 検索: '山田' ---");
// const yamadaBooks = searchBooks(library, "山田");
// console.log(`検索クエリ: "${yamadaBooks.query}", ヒット数: ${yamadaBooks.totalCount}`);
// yamadaBooks.results.forEach((book) => {
//   console.log(`  [${book.id}] ${book.title} / ${book.author} (${book.year}) - ${book.status}`);
// });
//
// // --- 貸出テスト ---
// console.log("\n--- 貸出テスト ---");
// handleResult(borrowBook(library, 3, "木村"));   // 成功するはず
// handleResult(borrowBook(library, 2, "中村"));   // 既に貸出中
// handleResult(borrowBook(library, 99, "田村"));  // 存在しない本
//
// // --- 返却テスト ---
// console.log("\n--- 返却テスト ---");
// handleResult(returnBook(library, 2));  // 成功するはず（佐藤さんが借りていた本）
// handleResult(returnBook(library, 1));  // 貸出中ではない
//
// // --- 統計テスト ---
// console.log("\n--- 蔵書統計 ---");
// const stats = getLibraryStats(library);
// console.log(`総冊数: ${stats.total}`);
// console.log(`利用可能: ${stats.available}`);
// console.log(`貸出中: ${stats.borrowed}`);
// console.log(`予約済: ${stats.reserved}`);
// console.log(`整備中: ${stats.maintenance}`);
