// ============================================
// Day 14 演習: 非同期処理
// ============================================
// setTimeout で「データ取得」をシミュレートし、
// Promise と async/await で実装しましょう。
// 各 TODO の部分を埋めてください。
// 実行: node exercises/exercise1.js
// ============================================

// --- サンプルデータ（実際のDBやAPIの代わり） ---
const database = {
  users: {
    1: { id: 1, name: "田中太郎", email: "tanaka@example.com" },
    2: { id: 2, name: "佐藤花子", email: "sato@example.com" },
  },
  posts: {
    1: [
      { postId: 101, title: "JavaScriptを学び始めました", userId: 1 },
      { postId: 102, title: "非同期処理が面白い", userId: 1 },
    ],
    2: [
      { postId: 201, title: "料理のレシピ", userId: 2 },
    ],
  },
  comments: {
    101: [
      { commentId: 1001, text: "頑張ってください！", author: "佐藤" },
      { commentId: 1002, text: "応援しています", author: "鈴木" },
    ],
    102: [
      { commentId: 1003, text: "私も面白いと思います", author: "佐藤" },
    ],
    201: [],
  },
};

// ============================================
// 問題1: fetchUser を Promise で実装する
// ============================================
// TODO: userId を受け取り、1秒後にユーザー情報を返す関数を作ってください
// - new Promise で Promise を作る
// - setTimeout で 1秒後に resolve する
// - ユーザーが見つからない場合は reject する
function fetchUser(userId) {
  // TODO: ここに Promise を返すコードを書いてください
  // return new Promise((resolve, reject) => {
  //   setTimeout(() => {
  //     const user = database.users[userId];
  //     if (user) {
  //       resolve(user);
  //     } else {
  //       reject(`ユーザーID ${userId} は見つかりません`);
  //     }
  //   }, 1000);
  // });
}

// ============================================
// 問題2: fetchPosts を Promise で実装する
// ============================================
// TODO: userId を受け取り、1秒後にそのユーザーの投稿一覧を返す関数を作ってください
function fetchPosts(userId) {
  // TODO: ここに Promise を返すコードを書いてください
  // ヒント: database.posts[userId] でアクセスできます
  // 投稿が見つからない場合は reject してください
}

// ============================================
// 問題3: fetchComments を Promise で実装する
// ============================================
// TODO: postId を受け取り、1秒後にそのコメント一覧を返す関数を作ってください
function fetchComments(postId) {
  // TODO: ここに Promise を返すコードを書いてください
  // ヒント: database.comments[postId] でアクセスできます
}

// ============================================
// 問題4: .then チェーンで順番に実行する
// ============================================
// TODO: fetchUser → fetchPosts → fetchComments を .then チェーンで実行してください
console.log("--- 問題4: .then チェーン ---");
console.log("データ取得開始...");

// TODO: ここに .then チェーンのコードを書いてください
// fetchUser(1)
//   .then((user) => {
//     console.log(`ユーザー: ${user.name}`);
//     return fetchPosts(user.id);
//   })
//   .then(...) ...

// ============================================
// 問題5: async/await で書き直す
// ============================================
// TODO: 問題4 と同じ処理を async/await で書いてください
async function main() {
  console.log("\n--- 問題5: async/await ---");
  const start = Date.now();

  // TODO: ここに async/await のコードを書いてください
  // const user = await fetchUser(1);
  // console.log(`ユーザー: ${user.name}`);
  // ...

  const elapsed = Date.now() - start;
  console.log(`\n経過時間: ${elapsed}ms`);
  // 期待: 約3000ms（1秒 × 3回の取得を順番に実行）
}

// main(); // ← 問題4の .then が終わった後に実行したい場合はコメントアウトを外す

// ============================================
// ボーナス問題: Promise.all で並列実行
// ============================================
// TODO: ユーザー1とユーザー2のデータを同時に取得してください
// Promise.all を使うと、2つの fetchUser を並列に実行できます
async function fetchBothUsers() {
  console.log("\n--- ボーナス: 並列実行 ---");
  const start = Date.now();

  // TODO: Promise.all を使って2人分のユーザーを同時に取得
  // const [user1, user2] = await Promise.all([...]);

  const elapsed = Date.now() - start;
  // console.log(`ユーザー1: ${user1.name}`);
  // console.log(`ユーザー2: ${user2.name}`);
  console.log(`経過時間: ${elapsed}ms`);
  // 期待: 約1000ms（並列なので1回分の待ち時間）
}

// fetchBothUsers();
