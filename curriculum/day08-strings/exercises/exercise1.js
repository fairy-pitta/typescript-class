// ============================================
// Day 8 演習: メールアドレスのバリデーション
// ============================================
// 文字列メソッドを使って、メールアドレスの
// 簡易チェックを行うプログラムを作ろう。
// 各関数の中身を実装してください。
// ============================================

// --- 関数1: isNotEmpty ---
// メールアドレスが空文字でないことを確認する
// 空文字 "" なら false、それ以外なら true を返す
// ヒント: 文字列の length を使おう
function isNotEmpty(email) {
  // ここにコードを書いてください

}

// --- 関数2: hasAtSign ---
// メールアドレスに @ が含まれることを確認する
// @ があれば true、なければ false を返す
// ヒント: includes() メソッドを使おう
function hasAtSign(email) {
  // ここにコードを書いてください

}

// --- 関数3: hasNoSpaces ---
// メールアドレスに空白（スペース）が含まれないことを確認する
// 空白がなければ true、あれば false を返す
// ヒント: includes(" ") の結果を反転させよう
function hasNoSpaces(email) {
  // ここにコードを書いてください

}

// --- 関数4: hasDomain ---
// @ の後にドット(.)があることを確認する
// 例: "user@example.com" → true
//     "user@example"     → false
//     "user.name@test"   → false（@の前のドットはNG）
// ヒント: indexOf("@") で @ の位置を取得し、
//         その後ろの部分に "." が含まれるかチェックしよう
//         slice() で @ の後ろの部分を切り出せる
function hasDomain(email) {
  // ここにコードを書いてください

}

// --- 関数5: validateEmail ---
// 上記の全チェックを実行し、結果をまとめて表示する関数
// 以下の形式で表示する:
//   === "test@example.com" のバリデーション ===
//   空でない: true
//   @がある: true
//   空白なし: true
//   ドメインあり: true
//   → 結果: 有効
// すべてのチェックが true なら "有効"、一つでも false なら "無効" と表示
function validateEmail(email) {
  // ここにコードを書いてください

}

// --- 関数6: formatEmail ---
// メールアドレスを整形する関数
// 1. 前後の空白を取り除く（trim）
// 2. すべて小文字に変換する（toLowerCase）
// 整形後の文字列を返す
function formatEmail(email) {
  // ここにコードを書いてください

}

// ============================================
// テストコード（実装後に実行して確認しよう）
// ============================================

console.log("=== メールバリデーションテスト ===");
console.log("");

// テスト1: 正しいメールアドレス
validateEmail("taro@example.com");
console.log("");

// テスト2: @ がないメールアドレス
validateEmail("taro-example.com");
console.log("");

// テスト3: 空白が含まれるメールアドレス
validateEmail("taro @example.com");
console.log("");

// テスト4: ドメインにドットがないメールアドレス
validateEmail("taro@example");
console.log("");

// テスト5: 空文字
validateEmail("");
console.log("");

// フォーマットテスト
console.log("=== フォーマットテスト ===");
const messy = "  Taro@EXAMPLE.COM  ";
console.log("整形前:", `"${messy}"`);
console.log("整形後:", `"${formatEmail(messy)}"`);

// ============================================
// 期待される出力:
// === メールバリデーションテスト ===
//
// === "taro@example.com" のバリデーション ===
// 空でない: true
// @がある: true
// 空白なし: true
// ドメインあり: true
// → 結果: 有効
//
// === "taro-example.com" のバリデーション ===
// 空でない: true
// @がある: false
// 空白なし: true
// ドメインあり: false
// → 結果: 無効
//
// === "taro @example.com" のバリデーション ===
// 空でない: true
// @がある: true
// 空白なし: false
// ドメインあり: true
// → 結果: 無効
//
// === "taro@example" のバリデーション ===
// 空でない: true
// @がある: true
// 空白なし: true
// ドメインあり: false
// → 結果: 無効
//
// === "" のバリデーション ===
// 空でない: false
// @がある: false
// 空白なし: true
// ドメインあり: false
// → 結果: 無効
//
// === フォーマットテスト ===
// 整形前: "  Taro@EXAMPLE.COM  "
// 整形後: "taro@example.com"
// ============================================
