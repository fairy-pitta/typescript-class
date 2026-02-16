// ============================================
// Day 12 演習: 分割代入とスプレッド構文（模範解答）
// ============================================
// 実行: node exercises/answer1.js
// ============================================

// --- APIレスポンス風データ ---
const apiResponse = {
  status: 200,
  message: "成功",
  data: {
    users: [
      {
        id: 1,
        name: "田中太郎",
        email: "tanaka@example.com",
        password: "hashed_abc123",
        profile: {
          age: 28,
          city: "東京",
          hobby: "読書",
        },
      },
      {
        id: 2,
        name: "佐藤花子",
        email: "sato@example.com",
        password: "hashed_def456",
        profile: {
          age: 32,
          city: "大阪",
          hobby: "料理",
        },
      },
      {
        id: 3,
        name: "鈴木一郎",
        email: "suzuki@example.com",
        password: "hashed_ghi789",
        profile: {
          age: 25,
          city: "福岡",
          hobby: "サッカー",
        },
      },
    ],
    total: 3,
  },
};

// ============================================
// 問題1: オブジェクトの分割代入
// ============================================
const { status, message } = apiResponse;

console.log("--- 問題1: 基本の分割代入 ---");
console.log(`ステータス: ${status}`);   // ステータス: 200
console.log(`メッセージ: ${message}`);   // メッセージ: 成功

// ============================================
// 問題2: ネストした分割代入
// ============================================
const { data: { users, total } } = apiResponse;

console.log("\n--- 問題2: ネストした分割代入 ---");
console.log(`ユーザー数: ${total}`);              // ユーザー数: 3
console.log(`最初のユーザー: ${users[0].name}`);  // 最初のユーザー: 田中太郎

// ============================================
// 問題3: 配列の分割代入
// ============================================
const [firstUser, ...otherUsers] = users;

console.log("\n--- 問題3: 配列の分割代入 ---");
console.log(`最初のユーザー: ${firstUser.name}`);  // 田中太郎
console.log(`残りの人数: ${otherUsers.length}`);    // 2

// ============================================
// 問題4: 分割代入 + デフォルト値 + リネーム
// ============================================
const { name: userName, role = "一般" } = firstUser;

console.log("\n--- 問題4: リネームとデフォルト値 ---");
console.log(`ユーザー名: ${userName}`); // 田中太郎
console.log(`役割: ${role}`);           // 一般

// ============================================
// 問題5: スプレッドでパスワードを除外する
// ============================================
const { password, ...safeUser } = firstUser;

console.log("\n--- 問題5: パスワード除外 ---");
console.log(safeUser);
// { id: 1, name: "田中太郎", email: "tanaka@example.com", profile: { ... } }

// ============================================
// 問題6: スプレッドでオブジェクトをマージ
// ============================================
const defaultSettings = {
  theme: "light",
  language: "ja",
  fontSize: 14,
  notifications: true,
};

const userPreferences = {
  theme: "dark",
  fontSize: 18,
};

const mergedSettings = { ...defaultSettings, ...userPreferences };

console.log("\n--- 問題6: 設定のマージ ---");
console.log(mergedSettings);
// { theme: "dark", language: "ja", fontSize: 18, notifications: true }

// ============================================
// 問題7: 全ユーザーの安全な情報を作る（まとめ問題）
// ============================================
const safeUsers = users.map((user) => {
  const { password, ...safe } = user;
  return safe;
});

console.log("\n--- 問題7: 全ユーザーの安全な情報 ---");
console.log(safeUsers);

// ============================================
// ボーナス問題: ネストしたプロパティの取り出し
// ============================================
const { profile: { city, hobby } } = users[0];

console.log("\n--- ボーナス: ネストしたプロパティ ---");
console.log(`都市: ${city}`);   // 東京
console.log(`趣味: ${hobby}`);  // 読書
