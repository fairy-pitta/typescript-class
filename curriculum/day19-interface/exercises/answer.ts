// ==========================================
// Day 19: オブジェクトの型とinterface - 模範解答
// ==========================================
// 実行: npx tsx exercises/answer.ts
// ==========================================

// ==========================================
// パート1: Author interfaceを定義しよう
// ==========================================

interface Author {
  readonly id: number;
  name: string;
  email: string;
  bio?: string;
}

const author1: Author = {
  id: 1,
  name: "田中太郎",
  email: "tanaka@example.com",
  bio: "Webエンジニア。TypeScriptが好きです。",
};

const author2: Author = {
  id: 2,
  name: "佐藤花子",
  email: "sato@example.com",
};

console.log("=== パート1: Author ===");
console.log(`著者1: ${author1.name} (${author1.email})`);
console.log(`著者2: ${author2.name} (${author2.email})`);
if (author1.bio) {
  console.log(`  自己紹介: ${author1.bio}`);
}
console.log("");

// ==========================================
// パート2: Comment interfaceを定義しよう
// ==========================================

interface Comment {
  readonly id: number;
  author: string;
  content: string;
  createdAt: string;
  likes: number;
}

const comment1: Comment = {
  id: 1,
  author: "読者A",
  content: "とても分かりやすい記事でした！",
  createdAt: "2024-01-15",
  likes: 5,
};

const comment2: Comment = {
  id: 2,
  author: "読者B",
  content: "参考になりました。もっと詳しく知りたいです。",
  createdAt: "2024-01-16",
  likes: 3,
};

const comment3: Comment = {
  id: 3,
  author: "読者C",
  content: "初心者にも優しい内容ですね。",
  createdAt: "2024-01-17",
  likes: 8,
};

console.log("=== パート2: Comment ===");
console.log(`コメント1: ${comment1.author} - "${comment1.content}"`);
console.log(`コメント2: ${comment2.author} - "${comment2.content}"`);
console.log(`コメント3: ${comment3.author} - "${comment3.content}"`);
console.log("");

// ==========================================
// パート3: Post interfaceを定義しよう
// ==========================================

interface Post {
  readonly id: number;
  title: string;
  content: string;
  author: Author;
  tags: string[];
  comments: Comment[];
  published: boolean;
  createdAt: string;
}

const post1: Post = {
  id: 1,
  title: "TypeScript入門ガイド",
  content:
    "TypeScriptはJavaScriptに型を追加した言語です。この記事では基本的な使い方を解説します。",
  author: author1,
  tags: ["TypeScript", "プログラミング", "入門"],
  comments: [comment1, comment2],
  published: true,
  createdAt: "2024-01-10",
};

console.log("=== パート3: Post ===");
console.log(`記事: ${post1.title}`);
console.log(`著者: ${post1.author.name}`);
console.log(`タグ: ${post1.tags.join(", ")}`);
console.log(`コメント数: ${post1.comments.length}`);
console.log(`公開: ${post1.published ? "はい" : "いいえ"}`);
console.log("");

// ==========================================
// パート4: interfaceを拡張しよう
// ==========================================

interface FeaturedPost extends Post {
  featuredImage: string;
  priority: number;
}

const featuredPost: FeaturedPost = {
  id: 2,
  title: "2024年のWeb開発トレンド",
  content: "今年注目すべきWeb開発の技術トレンドをまとめました。",
  author: author2,
  tags: ["Web開発", "トレンド", "2024"],
  comments: [comment3],
  published: true,
  createdAt: "2024-01-20",
  featuredImage: "https://example.com/images/trend2024.jpg",
  priority: 1,
};

console.log("=== パート4: FeaturedPost（拡張） ===");
console.log(`注目記事: ${featuredPost.title}`);
console.log(`画像: ${featuredPost.featuredImage}`);
console.log(`優先度: ${featuredPost.priority}`);
console.log("");

// ==========================================
// パート5: 表示関数を作ろう
// ==========================================

// 記事を表示する関数
function displayPost(post: Post): void {
  console.log("============================");
  console.log(post.title);
  console.log(`著者: ${post.author.name} | 日付: ${post.createdAt}`);
  console.log("----------------------------");
  console.log(post.content);
  console.log("----------------------------");
  console.log(`タグ: ${post.tags.join(", ")}`);
  console.log(`コメント: ${post.comments.length}件`);
  console.log("============================");
}

// コメント一覧を表示する関数
function displayComments(comments: Comment[]): void {
  comments.forEach((comment) => {
    console.log(
      `  [${comment.author}] ${comment.content} (いいね${comment.likes})`
    );
  });
}

console.log("=== パート5: 表示関数 ===");
displayPost(post1);
console.log("--- コメント一覧 ---");
displayComments(post1.comments);
console.log("");

console.log("全ての演習が完了しました！");
