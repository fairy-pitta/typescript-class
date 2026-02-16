// ============================================
// Day 2 演習: データ型を調べよう（模範解答）
// ============================================
// 実行方法: node exercises/answer1.js
// ============================================

// --- ステップ1: 各データ型の変数を作ろう ---

// 文字列（string）
const myString = "こんにちは、JavaScript！";

// 数値（number）- 整数
const myInteger = 42;

// 数値（number）- 小数
const myDecimal = 3.14;

// 真偽値（boolean）
const myBoolean = true;

// undefined（宣言だけして値を入れない）
let myUndefined;

// null（意図的に「空」を設定）
const myNull = null;

// --- ステップ2: typeof で型を調べて表示しよう ---

console.log("=== 各変数の値と型 ===");
console.log(`myString   の値: ${myString}, 型: ${typeof myString}`);
console.log(`myInteger  の値: ${myInteger}, 型: ${typeof myInteger}`);
console.log(`myDecimal  の値: ${myDecimal}, 型: ${typeof myDecimal}`);
console.log(`myBoolean  の値: ${myBoolean}, 型: ${typeof myBoolean}`);
console.log(`myUndefined の値: ${myUndefined}, 型: ${typeof myUndefined}`);
console.log(`myNull     の値: ${myNull}, 型: ${typeof myNull}`);

// --- ステップ3: typeof の罠を確認しよう ---

console.log("\n=== typeof の罠 ===");
console.log(`typeof null = "${typeof null}"`);
// "object" と表示される！ これはJavaScriptの歴史的なバグ

console.log(`typeof NaN = "${typeof NaN}"`);
// "number" と表示される！ Not a Number なのに number という矛盾

console.log(`typeof undefined = "${typeof undefined}"`);
// "undefined" と表示される（これは期待通り）

// --- ステップ4: 型変換の実験をしよう ---

console.log("\n=== 型変換の実験 ===");

// 文字列 + 数値 → 文字列結合
console.log(`"10" + 5 = ${"10" + 5}`);       // "105"（文字列結合）
console.log(`typeof ("10" + 5) = ${typeof ("10" + 5)}`); // "string"

// 文字列 - 数値 → 数値計算
console.log(`"10" - 5 = ${"10" - 5}`);       // 5（数値計算）
console.log(`typeof ("10" - 5) = ${typeof ("10" - 5)}`); // "number"

// Number() で文字列を数値に変換
console.log(`Number("42") = ${Number("42")}`);     // 42
console.log(`Number("3.14") = ${Number("3.14")}`); // 3.14
console.log(`Number("abc") = ${Number("abc")}`);   // NaN（変換できない）
console.log(`Number("") = ${Number("")}`);          // 0
console.log(`Number(true) = ${Number(true)}`);      // 1
console.log(`Number(false) = ${Number(false)}`);    // 0

// Boolean() でいろんな値を変換
console.log("\n=== Falsy値の確認 ===");
console.log(`Boolean(0) = ${Boolean(0)}`);           // false
console.log(`Boolean("") = ${Boolean("")}`);          // false
console.log(`Boolean(null) = ${Boolean(null)}`);      // false
console.log(`Boolean(undefined) = ${Boolean(undefined)}`); // false
console.log(`Boolean(NaN) = ${Boolean(NaN)}`);        // false

console.log("\n=== Truthy値の確認 ===");
console.log(`Boolean(1) = ${Boolean(1)}`);            // true
console.log(`Boolean("hello") = ${Boolean("hello")}`);// true
console.log(`Boolean(-1) = ${Boolean(-1)}`);          // true（0以外の数値はtrue）
console.log(`Boolean("0") = ${Boolean("0")}`);        // true（文字列の"0"はtrue！）

// --- ボーナス: 比較の結果の型を調べよう ---

console.log("\n=== 比較結果の型 ===");
const isGreater = 10 > 5;
console.log(`10 > 5 の結果: ${isGreater}, 型: ${typeof isGreater}`);

const isEqual = "hello" === "hello";
console.log(`"hello" === "hello" の結果: ${isEqual}, 型: ${typeof isEqual}`);

const isNotEqual = 10 !== 20;
console.log(`10 !== 20 の結果: ${isNotEqual}, 型: ${typeof isNotEqual}`);
