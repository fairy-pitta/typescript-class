// ============================================
// Day 8 模範解答: メールアドレスのバリデーション
// ============================================

// --- 関数1: isNotEmpty ---
// メールアドレスが空文字でないことを確認する
function isNotEmpty(email) {
  return email.length > 0;
}

// --- 関数2: hasAtSign ---
// メールアドレスに @ が含まれることを確認する
function hasAtSign(email) {
  return email.includes("@");
}

// --- 関数3: hasNoSpaces ---
// メールアドレスに空白が含まれないことを確認する
function hasNoSpaces(email) {
  return !email.includes(" ");
}

// --- 関数4: hasDomain ---
// @ の後にドット(.)があることを確認する
function hasDomain(email) {
  const atIndex = email.indexOf("@");
  // @ がなければドメインもなし
  if (atIndex === -1) {
    return false;
  }
  // @ の後ろの部分を取得
  const afterAt = email.slice(atIndex + 1);
  // ドットが含まれるかチェック
  return afterAt.includes(".");
}

// --- 関数5: validateEmail ---
// 上記の全チェックを実行し、結果をまとめて表示する
function validateEmail(email) {
  const checkNotEmpty = isNotEmpty(email);
  const checkAtSign = hasAtSign(email);
  const checkNoSpaces = hasNoSpaces(email);
  const checkDomain = hasDomain(email);

  const isValid = checkNotEmpty && checkAtSign && checkNoSpaces && checkDomain;

  console.log(`=== "${email}" のバリデーション ===`);
  console.log("空でない:", checkNotEmpty);
  console.log("@がある:", checkAtSign);
  console.log("空白なし:", checkNoSpaces);
  console.log("ドメインあり:", checkDomain);
  console.log("→ 結果:", isValid ? "有効" : "無効");
}

// --- 関数6: formatEmail ---
// メールアドレスを整形する
function formatEmail(email) {
  return email.trim().toLowerCase();
}

// ============================================
// テストコード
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
