// ============================================
// Day 14 演習: 非同期処理（模範解答）
// ============================================
// 実行: node exercises/answer1.js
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
function fetchUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = database.users[userId];
      if (user) {
        resolve(user);
      } else {
        reject(`ユーザーID ${userId} は見つかりません`);
      }
    }, 1000);
  });
}

// ============================================
// 問題2: fetchPosts を Promise で実装する
// ============================================
function fetchPosts(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const posts = database.posts[userId];
      if (posts) {
        resolve(posts);
      } else {
        reject(`ユーザーID ${userId} の投稿が見つかりません`);
      }
    }, 1000);
  });
}

// ============================================
// 問題3: fetchComments を Promise で実装する
// ============================================
function fetchComments(postId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const comments = database.comments[postId];
      if (comments !== undefined) {
        resolve(comments);
      } else {
        reject(`投稿ID ${postId} のコメントが見つかりません`);
      }
    }, 1000);
  });
}

// ============================================
// 問題4: .then チェーンで順番に実行する
// ============================================
console.log("--- 問題4: .then チェーン ---");
console.log("データ取得開始...");

fetchUser(1)
  .then((user) => {
    console.log(`ユーザー: ${user.name}（${user.email}）`);
    return fetchPosts(user.id);
  })
  .then((posts) => {
    console.log(`投稿数: ${posts.length}件`);
    posts.forEach((post) => {
      console.log(`  - ${post.title}`);
    });
    return fetchComments(posts[0].postId);
  })
  .then((comments) => {
    console.log(`最初の投稿のコメント数: ${comments.length}件`);
    comments.forEach((comment) => {
      console.log(`  - ${comment.author}: ${comment.text}`);
    });
  })
  .catch((error) => {
    console.log(`エラー: ${error}`);
  })
  .finally(() => {
    // 問題4の後に問題5を実行
    main();
  });

// ============================================
// 問題5: async/await で書き直す
// ============================================
async function main() {
  console.log("\n--- 問題5: async/await ---");
  const start = Date.now();

  try {
    // ユーザー情報を取得
    const user = await fetchUser(1);
    console.log(`ユーザー: ${user.name}（${user.email}）`);

    // ユーザーの投稿一覧を取得
    const posts = await fetchPosts(user.id);
    console.log(`投稿数: ${posts.length}件`);
    posts.forEach((post) => {
      console.log(`  - ${post.title}`);
    });

    // 最初の投稿のコメントを取得
    const comments = await fetchComments(posts[0].postId);
    console.log(`最初の投稿のコメント数: ${comments.length}件`);
    comments.forEach((comment) => {
      console.log(`  - ${comment.author}: ${comment.text}`);
    });
  } catch (error) {
    console.log(`エラー: ${error}`);
  }

  const elapsed = Date.now() - start;
  console.log(`\n経過時間: ${elapsed}ms`);
  // 約3000ms（1秒 × 3回の取得を順番に実行）

  // ボーナスも実行
  await fetchBothUsers();
}

// ============================================
// ボーナス問題: Promise.all で並列実行
// ============================================
async function fetchBothUsers() {
  console.log("\n--- ボーナス: 並列実行 ---");
  const start = Date.now();

  try {
    // 2人のユーザーを同時に取得（並列実行）
    const [user1, user2] = await Promise.all([
      fetchUser(1),
      fetchUser(2),
    ]);

    console.log(`ユーザー1: ${user1.name}`);
    console.log(`ユーザー2: ${user2.name}`);
  } catch (error) {
    console.log(`エラー: ${error}`);
  }

  const elapsed = Date.now() - start;
  console.log(`経過時間: ${elapsed}ms`);
  // 約1000ms（並列なので1回分の待ち時間）
}
