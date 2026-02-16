// ============================================
// Day 21 演習: 図形の面積計算システム
// ============================================
// 型の絞り込み（Type Narrowing）を使って、
// 図形の面積を計算するプログラムを完成させましょう。
//
// 実行コマンド: npx tsx exercises/exercise.ts
// ============================================

// --- 1. 図形の型定義 ---
// 以下の3つの型を定義してください。
// それぞれ kind プロパティ（リテラル型）を持つ discriminated union にします。

// TODO: Circle 型を定義（kind: "circle", radius: number）
// type Circle = ...

// TODO: Rectangle 型を定義（kind: "rectangle", width: number, height: number）
// type Rectangle = ...

// TODO: Triangle 型を定義（kind: "triangle", base: number, height: number）
// type Triangle = ...

// TODO: Shape 型を定義（Circle | Rectangle | Triangle の Union型）
// type Shape = ...

// --- 2. 面積を計算する関数 ---
// switch文を使って型を絞り込み、面積を計算してください。
// default で never 型による網羅性チェックを入れてください。

// TODO: calculateArea 関数を実装
// function calculateArea(shape: Shape): number {
//   switch (shape.kind) {
//     円の面積: Math.PI * radius^2
//     長方形の面積: width * height
//     三角形の面積: (base * height) / 2
//     default: never型で網羅性チェック
//   }
// }

// --- 3. 図形の情報を日本語で返す関数 ---
// 型の絞り込みを使って、図形の情報を文字列で返してください。
// 例: "円（半径: 5）" や "長方形（幅: 10, 高さ: 3）"

// TODO: describeShape 関数を実装
// function describeShape(shape: Shape): string {
//   ...
// }

// --- 4. ユーザー定義型ガード ---
// 面積が100以上の図形かどうかを判定する型ガード関数を作ってください。
// 戻り値の型は shape is Shape にしてください（大きい図形も Shape のまま）。
// ※ ここでは「型ガードの書き方を練習する」のが目的です。

// TODO: isLargeShape 型ガード関数を実装
// function isLargeShape(shape: Shape): shape is Shape {
//   ...
// }

// --- 5. テスト用コード ---
// 上記の関数がすべて実装できたら、以下のコメントを解除して実行してみましょう。

// const shapes: Shape[] = [
//   { kind: "circle", radius: 5 },
//   { kind: "rectangle", width: 10, height: 3 },
//   { kind: "triangle", base: 8, height: 4 },
//   { kind: "circle", radius: 10 },
//   { kind: "rectangle", width: 20, height: 15 },
// ];
//
// console.log("=== 図形の面積計算 ===");
// for (const shape of shapes) {
//   const desc = describeShape(shape);
//   const area = calculateArea(shape);
//   console.log(`${desc} → 面積: ${area.toFixed(2)}`);
// }
//
// console.log("\n=== 大きい図形（面積100以上）===");
// for (const shape of shapes) {
//   if (isLargeShape(shape)) {
//     console.log(`${describeShape(shape)} は大きい図形です（面積: ${calculateArea(shape).toFixed(2)}）`);
//   }
// }
