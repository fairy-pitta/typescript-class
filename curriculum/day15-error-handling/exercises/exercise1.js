// ============================================
// Day 15 演習: エラーハンドリング
// ============================================
// ユーザー登録のバリデーション関数を作り、
// try/catch で安全に呼び出しましょう。
// 各 TODO の部分を埋めてください。
// 実行: node exercises/exercise1.js
// ============================================

// ============================================
// 問題1: validateUsername - ユーザー名のバリデーション
// ============================================
// TODO: 以下のルールでバリデーション関数を作ってください
// - 文字列でなければ TypeError を throw
// - 空文字なら Error を throw（メッセージ: "ユーザー名を入力してください"）
// - 3文字未満なら Error を throw（メッセージ: "ユーザー名は3文字以上で入力してください"）
// - 20文字を超えるなら Error を throw（メッセージ: "ユーザー名は20文字以下で入力してください"）
// - すべてOKなら true を返す
function validateUsername(username) {
  // TODO: ここにバリデーションのコードを書いてください
  return true;
}

// ============================================
// 問題2: validateEmail - メールアドレスのバリデーション
// ============================================
// TODO: 以下のルールでバリデーション関数を作ってください
// - 文字列でなければ TypeError を throw
// - 空文字なら Error を throw（メッセージ: "メールアドレスを入力してください"）
// - "@" が含まれていなければ Error を throw（メッセージ: "メールアドレスの形式が正しくありません"）
// - すべてOKなら true を返す
function validateEmail(email) {
  // TODO: ここにバリデーションのコードを書いてください
  return true;
}

// ============================================
// 問題3: validatePassword - パスワードのバリデーション
// ============================================
// TODO: 以下のルールでバリデーション関数を作ってください
// - 文字列でなければ TypeError を throw
// - 8文字未満なら Error を throw（メッセージ: "パスワードは8文字以上で入力してください"）
// - 数字が含まれていなければ Error を throw（メッセージ: "パスワードには数字を含めてください"）
//   ヒント: /[0-9]/.test(password) で数字が含まれるかチェックできる
// - すべてOKなら true を返す
function validatePassword(password) {
  // TODO: ここにバリデーションのコードを書いてください
  return true;
}

// ============================================
// 問題4: registerUser - バリデーションをまとめて実行
// ============================================
// TODO: 3つのバリデーションを呼び出し、
//       すべてOKなら「登録成功」を、
//       エラーがあれば「登録失敗」とエラーメッセージを表示する関数を作ってください
function registerUser(username, email, password) {
  // TODO: try/catch を使ってバリデーションを実行してください
  // try {
  //   validateUsername(username);
  //   validateEmail(email);
  //   validatePassword(password);
  //   console.log(`登録成功！ ユーザー名: ${username}, メール: ${email}`);
  //   return true;
  // } catch (error) {
  //   console.log(`登録失敗: ${error.message}`);
  //   return false;
  // }
}

// --- テスト ---
console.log("=== ユーザー登録テスト ===\n");

console.log("--- テスト1: 正常な入力 ---");
registerUser("tanaka", "tanaka@example.com", "password123");
// 期待: 登録成功！ ユーザー名: tanaka, メール: tanaka@example.com

console.log("\n--- テスト2: ユーザー名が短い ---");
registerUser("ab", "tanaka@example.com", "password123");
// 期待: 登録失敗: ユーザー名は3文字以上で入力してください

console.log("\n--- テスト3: メールアドレスが不正 ---");
registerUser("tanaka", "tanaka-example.com", "password123");
// 期待: 登録失敗: メールアドレスの形式が正しくありません

console.log("\n--- テスト4: パスワードが短い ---");
registerUser("tanaka", "tanaka@example.com", "pass");
// 期待: 登録失敗: パスワードは8文字以上で入力してください

console.log("\n--- テスト5: パスワードに数字がない ---");
registerUser("tanaka", "tanaka@example.com", "password");
// 期待: 登録失敗: パスワードには数字を含めてください

console.log("\n--- テスト6: ユーザー名が数値 ---");
registerUser(12345, "tanaka@example.com", "password123");
// 期待: 登録失敗: ユーザー名は文字列で入力してください（TypeError）

// ============================================
// ボーナス問題: カスタムエラーを作る
// ============================================
// TODO: ValidationError というカスタムエラークラスを作ってください
// - Error を継承する
// - field プロパティ（どのフィールドのエラーか）を持つ
// - name プロパティを "ValidationError" にする

// class ValidationError extends Error {
//   constructor(field, message) {
//     TODO
//   }
// }

// TODO: validateUsername を ValidationError を使うように書き換えてみてください
// throw new ValidationError("username", "ユーザー名は3文字以上で入力してください");

// TODO: catch で instanceof を使ってエラーの種類を判定してみてください
// if (error instanceof ValidationError) {
//   console.log(`フィールド「${error.field}」のエラー: ${error.message}`);
// }
