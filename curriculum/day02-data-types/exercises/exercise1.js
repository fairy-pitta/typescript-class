// ============================================
// Day 2 演習: データ型を調べよう
// ============================================
// いろんな型の変数を作って typeof で型を確認しよう！
//
// 実行方法: node exercises/exercise1.js
// ============================================

// --- ステップ1: 各データ型の変数を作ろう ---

// TODO: 文字列（string）の変数を作ろう
// 例: const myString = "Hello";

// TODO: 数値（number）の変数を作ろう（整数と小数の2つ）
// 例: const myInteger = 42;
// 例: const myDecimal = 3.14;

// TODO: 真偽値（boolean）の変数を作ろう
// 例: const myBoolean = true;

// TODO: undefined の変数を作ろう（letで宣言だけして値を入れない）
// 例: let myUndefined;

// TODO: null の変数を作ろう
// 例: const myNull = null;


// --- ステップ2: typeof で型を調べて表示しよう ---

// TODO: 各変数に対して typeof を使い、以下の形式で表示しよう
// 例: console.log(`myString の値: ${myString}, 型: ${typeof myString}`);

// TODO: 上で作ったすべての変数の型を表示しよう


// --- ステップ3: typeof の罠を確認しよう ---

// TODO: typeof null の結果を表示して確認しよう
// console.log(`typeof null = ${typeof null}`);
// 何が表示されるか予想してから実行してみよう！

// TODO: typeof NaN の結果を表示して確認しよう
// 何が表示されるか予想してから実行してみよう！


// --- ステップ4: 型変換の実験をしよう ---

// TODO: 文字列と数値を + で足してみよう
// 例: console.log("10" + 5); // 結果を予想してみよう

// TODO: 文字列と数値を - で引いてみよう
// 例: console.log("10" - 5); // 結果を予想してみよう

// TODO: Number() で文字列を数値に変換してみよう
// 例: console.log(Number("42")); // 結果は？
// 例: console.log(Number("abc")); // 数値にできない文字列はどうなる？

// TODO: Boolean() でいろんな値を変換してみよう
// 例: console.log(Boolean(0));     // 結果は？
// 例: console.log(Boolean(""));    // 結果は？
// 例: console.log(Boolean("hello")); // 結果は？
// 例: console.log(Boolean(null));  // 結果は？


// --- ボーナス: 比較の結果の型を調べよう ---

// TODO: 比較演算の結果が何型になるか調べてみよう
// 例: const isGreater = 10 > 5;
//     console.log(`10 > 5 の結果: ${isGreater}, 型: ${typeof isGreater}`);
