// ============================================
// Day 22 演習: 汎用ユーティリティ関数をジェネリクスで実装（模範解答）
// ============================================
// 実行コマンド: npx tsx exercises/answer.ts
// ============================================

// --- 1. getFirst<T> ---
// 配列の最初の要素を返す関数

function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

// --- 2. getLast<T> ---
// 配列の最後の要素を返す関数

function getLast<T>(arr: T[]): T | undefined {
  return arr[arr.length - 1];
}

// --- 3. getValue<T, K> ---
// オブジェクトから指定したキーの値を取得する関数
// K は T のキーに制約される

function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// --- 4. wrapInArray<T> ---
// 任意の値を配列に包んで返す関数

function wrapInArray<T>(value: T): T[] {
  return [value];
}

// --- 5. Result<T> ジェネリック型 ---
// discriminated union を使って成功/失敗を表現

type Result<T> =
  | { success: true; data: T }
  | { success: false; error: string };

// --- 6. createSuccess と createFailure 関数 ---

function createSuccess<T>(data: T): Result<T> {
  return { success: true, data };
}

function createFailure<T>(error: string): Result<T> {
  return { success: false, error };
}

// --- 7. handleResult 関数 ---
// discriminated union の型絞り込みを使って処理を分岐

function handleResult<T>(result: Result<T>): void {
  if (result.success) {
    // result は { success: true; data: T } に絞り込まれる
    console.log("成功:", result.data);
  } else {
    // result は { success: false; error: string } に絞り込まれる
    console.log("失敗:", result.error);
  }
}

// --- テスト用コード ---

console.log("=== getFirst / getLast ===");
console.log(getFirst([10, 20, 30]));       // 10
console.log(getFirst(["a", "b", "c"]));    // "a"
console.log(getFirst([]));                  // undefined
console.log(getLast([10, 20, 30]));         // 30
console.log(getLast(["x", "y", "z"]));      // "z"
console.log(getLast([]));                    // undefined

console.log("\n=== getValue ===");
const user = { name: "太郎", age: 25, city: "東京" };
console.log(getValue(user, "name"));  // "太郎"
console.log(getValue(user, "age"));   // 25
console.log(getValue(user, "city"));  // "東京"

console.log("\n=== wrapInArray ===");
console.log(wrapInArray(42));         // [42]
console.log(wrapInArray("hello"));    // ["hello"]
console.log(wrapInArray(true));       // [true]

console.log("\n=== Result<T> ===");
const success = createSuccess({ id: 1, name: "太郎" });
const failure = createFailure<string>("データが見つかりません");

handleResult(success);
// → 成功: { id: 1, name: "太郎" }

handleResult(failure);
// → 失敗: データが見つかりません
