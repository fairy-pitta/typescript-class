// ============================================
// Day 15 演習: エラーハンドリング（模範解答）
// ============================================
// 実行: node exercises/answer1.js
// ============================================

// ============================================
// ボーナス: カスタムエラークラス
// ============================================
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

// ============================================
// 問題1: validateUsername - ユーザー名のバリデーション
// ============================================
function validateUsername(username) {
  if (typeof username !== "string") {
    throw new ValidationError("username", "ユーザー名は文字列で入力してください");
  }
  if (username === "") {
    throw new ValidationError("username", "ユーザー名を入力してください");
  }
  if (username.length < 3) {
    throw new ValidationError("username", "ユーザー名は3文字以上で入力してください");
  }
  if (username.length > 20) {
    throw new ValidationError("username", "ユーザー名は20文字以下で入力してください");
  }
  return true;
}

// ============================================
// 問題2: validateEmail - メールアドレスのバリデーション
// ============================================
function validateEmail(email) {
  if (typeof email !== "string") {
    throw new ValidationError("email", "メールアドレスは文字列で入力してください");
  }
  if (email === "") {
    throw new ValidationError("email", "メールアドレスを入力してください");
  }
  if (!email.includes("@")) {
    throw new ValidationError("email", "メールアドレスの形式が正しくありません");
  }
  return true;
}

// ============================================
// 問題3: validatePassword - パスワードのバリデーション
// ============================================
function validatePassword(password) {
  if (typeof password !== "string") {
    throw new ValidationError("password", "パスワードは文字列で入力してください");
  }
  if (password.length < 8) {
    throw new ValidationError("password", "パスワードは8文字以上で入力してください");
  }
  if (!/[0-9]/.test(password)) {
    throw new ValidationError("password", "パスワードには数字を含めてください");
  }
  return true;
}

// ============================================
// 問題4: registerUser - バリデーションをまとめて実行
// ============================================
function registerUser(username, email, password) {
  try {
    validateUsername(username);
    validateEmail(email);
    validatePassword(password);

    console.log(`登録成功！ ユーザー名: ${username}, メール: ${email}`);
    return true;
  } catch (error) {
    // ボーナス: カスタムエラーの種類で分岐
    if (error instanceof ValidationError) {
      console.log(`登録失敗（${error.field}）: ${error.message}`);
    } else {
      console.log(`予期しないエラー: ${error.message}`);
    }
    return false;
  }
}

// --- テスト ---
console.log("=== ユーザー登録テスト ===\n");

console.log("--- テスト1: 正常な入力 ---");
registerUser("tanaka", "tanaka@example.com", "password123");
// 登録成功！ ユーザー名: tanaka, メール: tanaka@example.com

console.log("\n--- テスト2: ユーザー名が短い ---");
registerUser("ab", "tanaka@example.com", "password123");
// 登録失敗（username）: ユーザー名は3文字以上で入力してください

console.log("\n--- テスト3: メールアドレスが不正 ---");
registerUser("tanaka", "tanaka-example.com", "password123");
// 登録失敗（email）: メールアドレスの形式が正しくありません

console.log("\n--- テスト4: パスワードが短い ---");
registerUser("tanaka", "tanaka@example.com", "pass");
// 登録失敗（password）: パスワードは8文字以上で入力してください

console.log("\n--- テスト5: パスワードに数字がない ---");
registerUser("tanaka", "tanaka@example.com", "password");
// 登録失敗（password）: パスワードには数字を含めてください

console.log("\n--- テスト6: ユーザー名が数値 ---");
registerUser(12345, "tanaka@example.com", "password123");
// 登録失敗（username）: ユーザー名は文字列で入力してください

// ============================================
// 追加テスト: finally の動作確認
// ============================================
console.log("\n=== finally の動作確認 ===\n");

function registerWithLog(username, email, password) {
  console.log("登録処理を開始します...");
  try {
    validateUsername(username);
    validateEmail(email);
    validatePassword(password);
    console.log(`登録成功！ ユーザー名: ${username}`);
    return true;
  } catch (error) {
    if (error instanceof ValidationError) {
      console.log(`登録失敗（${error.field}）: ${error.message}`);
    } else {
      console.log(`予期しないエラー: ${error.message}`);
    }
    return false;
  } finally {
    // 成功でも失敗でも必ず実行される
    console.log("登録処理が完了しました（finally）");
  }
}

registerWithLog("suzuki", "suzuki@example.com", "mypass123");
console.log("---");
registerWithLog("", "suzuki@example.com", "mypass123");
