// ============================================
// Day 12 演習: 分割代入とスプレッド構文
// ============================================
// APIレスポンス風のデータを使って練習しましょう。
// 各 TODO の部分を埋めてください。
// 実行: node exercises/exercise1.js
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
// TODO: apiResponse から status と message を分割代入で取り出してください
// const { ??? } = apiResponse;

console.log("--- 問題1: 基本の分割代入 ---");
// console.log(`ステータス: ${status}`);   // 期待: ステータス: 200
// console.log(`メッセージ: ${message}`);   // 期待: メッセージ: 成功

// ============================================
// 問題2: ネストした分割代入
// ============================================
// TODO: apiResponse から data の中の users と total を分割代入で取り出してください
// const { data: { ??? } } = apiResponse;

console.log("\n--- 問題2: ネストした分割代入 ---");
// console.log(`ユーザー数: ${total}`);     // 期待: ユーザー数: 3
// console.log(`最初のユーザー: ${users[0].name}`); // 期待: 最初のユーザー: 田中太郎

// ============================================
// 問題3: 配列の分割代入
// ============================================
// TODO: users 配列（問題2で取り出したもの、または apiResponse.data.users）から
//       最初のユーザーを firstUser、残りを otherUsers として取り出してください
const users = apiResponse.data.users;
// const [???, ...???] = users;

console.log("\n--- 問題3: 配列の分割代入 ---");
// console.log(`最初のユーザー: ${firstUser.name}`);  // 期待: 田中太郎
// console.log(`残りの人数: ${otherUsers.length}`);    // 期待: 2

// ============================================
// 問題4: 分割代入 + デフォルト値 + リネーム
// ============================================
// TODO: firstUser（問題3で取り出したもの、または users[0]）から
//       name を userName として取り出し、
//       role にデフォルト値 "一般" を設定してください
const firstUser = users[0];
// const { ???: ???, ??? = ??? } = firstUser;

console.log("\n--- 問題4: リネームとデフォルト値 ---");
// console.log(`ユーザー名: ${userName}`); // 期待: 田中太郎
// console.log(`役割: ${role}`);           // 期待: 一般

// ============================================
// 問題5: スプレッドでパスワードを除外する
// ============================================
// TODO: firstUser から password を分割代入で取り出し、
//       残りのプロパティを safeUser としてまとめてください
//       （パスワードを含まない安全なユーザーオブジェクトを作る）
// const { ???, ...??? } = firstUser;

console.log("\n--- 問題5: パスワード除外 ---");
// console.log(safeUser);
// 期待: { id: 1, name: "田中太郎", email: "tanaka@example.com", profile: { ... } }
// （password が含まれていないことを確認）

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

// TODO: defaultSettings と userPreferences をスプレッド構文でマージしてください
// userPreferences の値が優先されるようにしてください
const mergedSettings = {}; // ← ここを修正

console.log("\n--- 問題6: 設定のマージ ---");
console.log(mergedSettings);
// 期待: { theme: "dark", language: "ja", fontSize: 18, notifications: true }

// ============================================
// 問題7: 全ユーザーの安全な情報を作る（まとめ問題）
// ============================================
// TODO: users 配列から、各ユーザーの password を除外した
//       安全なユーザー情報の配列を作ってください
//       （map と分割代入・スプレッドを組み合わせる）
const safeUsers = []; // ← ここを修正

console.log("\n--- 問題7: 全ユーザーの安全な情報 ---");
console.log(safeUsers);
// 期待: password が含まれていない3人のユーザー情報の配列

// ============================================
// ボーナス問題: ネストしたプロパティの取り出し
// ============================================
// TODO: users の最初のユーザーから、profile の中の city と hobby を
//       分割代入で直接取り出してください
// const { profile: { ??? } } = users[0];

console.log("\n--- ボーナス: ネストしたプロパティ ---");
// console.log(`都市: ${city}`);   // 期待: 東京
// console.log(`趣味: ${hobby}`);  // 期待: 読書
