// ============================================
// Day 22 演習: 汎用ユーティリティ関数をジェネリクスで実装
// ============================================
// ジェネリクスを使って、型安全な汎用関数を作りましょう。
//
// 実行コマンド: npx tsx exercises/exercise.ts
// ============================================

// --- 1. getFirst<T> ---
// 配列の最初の要素を返す関数
// 空配列の場合は undefined を返す

// TODO: getFirst 関数を実装してください
// function getFirst<T>(arr: T[]): T | undefined {
//   ...
// }

// --- 2. getLast<T> ---
// 配列の最後の要素を返す関数
// 空配列の場合は undefined を返す

// TODO: getLast 関数を実装してください
// function getLast<T>(arr: T[]): T | undefined {
//   ...
// }

// --- 3. getValue<T, K> ---
// オブジェクトから指定したキーの値を取得する関数
// K は T のキーに制約される（extends keyof T）

// TODO: getValue 関数を実装してください
// function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
//   ...
// }

// --- 4. wrapInArray<T> ---
// 任意の値を配列に包んで返す関数
// 例: wrapInArray(42) → [42]
// 例: wrapInArray("hello") → ["hello"]

// TODO: wrapInArray 関数を実装してください
// function wrapInArray<T>(value: T): T[] {
//   ...
// }

// --- 5. Result<T> ジェネリック型 ---
// API呼び出しの結果を表すジェネリック型を定義してください。
// 成功時: { success: true, data: T }
// 失敗時: { success: false, error: string }
// discriminated union を使ってください。

// TODO: Result<T> 型を定義してください
// type Result<T> = ...

// --- 6. createSuccess と createFailure 関数 ---
// Result<T> を簡単に作成するヘルパー関数を実装してください。

// TODO: createSuccess 関数を実装してください
// function createSuccess<T>(data: T): Result<T> {
//   ...
// }

// TODO: createFailure 関数を実装してください
// function createFailure<T>(error: string): Result<T> {
//   ...
// }

// --- 7. handleResult 関数 ---
// Result<T> を受け取り、成功なら data を表示、失敗なら error を表示する関数
// 型の絞り込みを使ってください

// TODO: handleResult 関数を実装してください
// function handleResult<T>(result: Result<T>): void {
//   ...
// }

// --- テスト用コード ---
// 上記の関数がすべて実装できたら、以下のコメントを解除して実行してみましょう。

// console.log("=== getFirst / getLast ===");
// console.log(getFirst([10, 20, 30]));       // 10
// console.log(getFirst(["a", "b", "c"]));    // "a"
// console.log(getFirst([]));                  // undefined
// console.log(getLast([10, 20, 30]));         // 30
// console.log(getLast(["x", "y", "z"]));      // "z"
// console.log(getLast([]));                    // undefined
//
// console.log("\n=== getValue ===");
// const user = { name: "太郎", age: 25, city: "東京" };
// console.log(getValue(user, "name"));  // "太郎"
// console.log(getValue(user, "age"));   // 25
// console.log(getValue(user, "city"));  // "東京"
//
// console.log("\n=== wrapInArray ===");
// console.log(wrapInArray(42));         // [42]
// console.log(wrapInArray("hello"));    // ["hello"]
// console.log(wrapInArray(true));       // [true]
//
// console.log("\n=== Result<T> ===");
// const success = createSuccess({ id: 1, name: "太郎" });
// const failure = createFailure<string>("データが見つかりません");
//
// handleResult(success);
// // → 成功: { id: 1, name: "太郎" }
//
// handleResult(failure);
// // → 失敗: データが見つかりません
