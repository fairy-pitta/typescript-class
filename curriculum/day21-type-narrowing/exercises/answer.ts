// ============================================
// Day 21 演習: 図形の面積計算システム（模範解答）
// ============================================
// 実行コマンド: npx tsx exercises/answer.ts
// ============================================

// --- 1. 図形の型定義 ---
// discriminated union: kind プロパティで型を判別する

type Circle = {
  kind: "circle";
  radius: number;
};

type Rectangle = {
  kind: "rectangle";
  width: number;
  height: number;
};

type Triangle = {
  kind: "triangle";
  base: number;
  height: number;
};

// Union型でまとめる
type Shape = Circle | Rectangle | Triangle;

// --- 2. 面積を計算する関数 ---
// switch文で kind を見て型を絞り込む
// default で never型による網羅性チェック

function calculateArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      // shape は Circle に絞り込まれる
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      // shape は Rectangle に絞り込まれる
      return shape.width * shape.height;
    case "triangle":
      // shape は Triangle に絞り込まれる
      return (shape.base * shape.height) / 2;
    default:
      // すべてのケースを処理済みなら、ここには到達しない
      // 将来 Shape に型を追加した場合、ここでコンパイルエラーになる
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}

// --- 3. 図形の情報を日本語で返す関数 ---
// switch文で型を絞り込み、各図形に応じた文字列を返す

function describeShape(shape: Shape): string {
  switch (shape.kind) {
    case "circle":
      return `円（半径: ${shape.radius}）`;
    case "rectangle":
      return `長方形（幅: ${shape.width}, 高さ: ${shape.height}）`;
    case "triangle":
      return `三角形（底辺: ${shape.base}, 高さ: ${shape.height}）`;
    default:
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}

// --- 4. ユーザー定義型ガード ---
// 面積が100以上かどうかを判定する型ガード関数
// 戻り値の型に「shape is Shape」と書くことで、
// この関数がtrueを返したブロック内では shape の型が絞り込まれる

function isLargeShape(shape: Shape): shape is Shape {
  return calculateArea(shape) >= 100;
}

// --- 5. テスト用コード ---

const shapes: Shape[] = [
  { kind: "circle", radius: 5 },
  { kind: "rectangle", width: 10, height: 3 },
  { kind: "triangle", base: 8, height: 4 },
  { kind: "circle", radius: 10 },
  { kind: "rectangle", width: 20, height: 15 },
];

console.log("=== 図形の面積計算 ===");
for (const shape of shapes) {
  const desc = describeShape(shape);
  const area = calculateArea(shape);
  console.log(`${desc} → 面積: ${area.toFixed(2)}`);
}

console.log("\n=== 大きい図形（面積100以上）===");
for (const shape of shapes) {
  if (isLargeShape(shape)) {
    console.log(`${describeShape(shape)} は大きい図形です（面積: ${calculateArea(shape).toFixed(2)}）`);
  }
}
