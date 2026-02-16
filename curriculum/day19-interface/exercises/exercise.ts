// ==========================================
// Day 19: オブジェクトの型とinterface - 演習
// ==========================================
// ブログ記事のデータモデルを作ろう！
// 実行: npx tsx exercises/exercise.ts
// ==========================================

// ==========================================
// パート1: Author interfaceを定義しよう
// ==========================================

// TODO: Author interfaceを定義してください
// プロパティ:
//   - id: number (readonly)
//   - name: string
//   - email: string
//   - bio?: string （オプショナル）

// TODO: Author interfaceを使って著者データを作成してください
// const author1: Author = { ... }
// const author2: Author = { ... }

console.log("=== パート1: Author ===");
// TODO: 以下のコメントを外して動作確認してください
// console.log(`著者1: ${author1.name} (${author1.email})`);
// console.log(`著者2: ${author2.name} (${author2.email})`);
// if (author1.bio) {
//   console.log(`  自己紹介: ${author1.bio}`);
// }
console.log("");

// ==========================================
// パート2: Comment interfaceを定義しよう
// ==========================================

// TODO: Comment interfaceを定義してください
// プロパティ:
//   - id: number (readonly)
//   - author: string（コメント投稿者の名前）
//   - content: string（コメント内容）
//   - createdAt: string（投稿日時 例: "2024-01-15"）
//   - likes: number（いいね数）

// TODO: コメントデータを3つ作成してください
// const comment1: Comment = { ... }
// const comment2: Comment = { ... }
// const comment3: Comment = { ... }

console.log("=== パート2: Comment ===");
// TODO: 以下のコメントを外して動作確認してください
// console.log(`コメント1: ${comment1.author} - "${comment1.content}"`);
// console.log(`コメント2: ${comment2.author} - "${comment2.content}"`);
// console.log(`コメント3: ${comment3.author} - "${comment3.content}"`);
console.log("");

// ==========================================
// パート3: Post interfaceを定義しよう
// ==========================================

// TODO: Post interfaceを定義してください
// プロパティ:
//   - id: number (readonly)
//   - title: string
//   - content: string
//   - author: Author（パート1で定義したinterface）
//   - tags: string[]
//   - comments: Comment[]（パート2で定義したinterface）
//   - published: boolean
//   - createdAt: string

// TODO: Post interfaceを使ってブログ記事データを作成してください
// const post1: Post = { ... }
// author1を著者として、comment1, comment2をコメントとして使ってください

console.log("=== パート3: Post ===");
// TODO: 以下のコメントを外して動作確認してください
// console.log(`記事: ${post1.title}`);
// console.log(`著者: ${post1.author.name}`);
// console.log(`タグ: ${post1.tags.join(", ")}`);
// console.log(`コメント数: ${post1.comments.length}`);
// console.log(`公開: ${post1.published ? "はい" : "いいえ"}`);
console.log("");

// ==========================================
// パート4: interfaceを拡張しよう
// ==========================================

// TODO: FeaturedPost interfaceを定義してください
// Post interfaceを拡張（extends）して以下のプロパティを追加:
//   - featuredImage: string（アイキャッチ画像のURL）
//   - priority: number（表示優先度）

// TODO: FeaturedPostデータを作成してください
// const featuredPost: FeaturedPost = { ... }

console.log("=== パート4: FeaturedPost（拡張） ===");
// TODO: 以下のコメントを外して動作確認してください
// console.log(`注目記事: ${featuredPost.title}`);
// console.log(`画像: ${featuredPost.featuredImage}`);
// console.log(`優先度: ${featuredPost.priority}`);
console.log("");

// ==========================================
// パート5: 表示関数を作ろう
// ==========================================

// TODO: 記事を表示する関数を作成してください
// 引数: post: Post
// 戻り値: void
// 表示形式:
// ============================
// タイトル
// 著者: 著者名 | 日付: 作成日
// ----------------------------
// 記事内容
// ----------------------------
// タグ: タグ1, タグ2
// コメント: X件
// ============================
function displayPost(post) {
  // TODO: 実装してください
}

// TODO: コメント一覧を表示する関数を作成してください
// 引数: comments: Comment[]
// 戻り値: void
// 表示形式:
// 各コメントを "  [著者] 内容 (いいねX)" で表示
function displayComments(comments) {
  // TODO: 実装してください
}

console.log("=== パート5: 表示関数 ===");
// TODO: 以下のコメントを外して動作確認してください
// displayPost(post1);
// console.log("--- コメント一覧 ---");
// displayComments(post1.comments);
console.log("");

console.log("全ての演習が完了しました！");
