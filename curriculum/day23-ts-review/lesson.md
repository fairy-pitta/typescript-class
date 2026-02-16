---
day: 23
title: "TypeScript基礎まとめ演習"
prev: day22-generics
next: day24-classes
estimated_minutes: 10
prerequisites: "Day16〜22のすべて（基本型、Union型、型エイリアス、interface、型の絞り込み、ジェネリクス）"
---

# CLAUDE_INSTRUCTIONS

このレッスンはDay 16〜22の総復習ミニプロジェクトである。演習が中心となる。

## 対話の流れ
1. まず「今回は総復習として、図書館の蔵書管理システムをTypeScriptで作る」と伝える
2. 理解パートでは各概念がどこで使われるかの一覧を示し、復習ポイントを確認する
3. 演習では段階的に実装を進めさせる（型定義 → 関数実装 → テスト）
4. 各関数を実装するたびに「これはDay何で学んだ概念ですね」と振り返りを入れる
5. 完成したらテストコードを実行して動作確認させる

## 重点ポイント
- 復習として各概念がどこで使われているか確認しながら進めること
- 「型があることで何が嬉しいか」を実感させる（コード補完、エラー検出）
- 実際のアプリケーション開発に近い型設計を体験させる

## つまずきやすいポイントへの対処法
- 一度にすべてを実装しようとすると混乱するので、型定義 → 関数 → テストの順番で段階的に進めるよう促す
- 型エラーが出た場合は「型のどこが合っていないか」を読み解く練習として活用する
- ジェネリクスの部分で詰まったら、まず具体的な型で書いてから汎用化するアプローチを勧める

---

# 理解パート

## 復習: Day 16〜22 で学んだ概念の一覧

今回のミニプロジェクトでは、これまで学んだ以下の概念をすべて使います。

| Day | 概念 | 今回の使いどころ |
|-----|------|-----------------|
| Day 16 | TypeScript基本、型注釈 | すべての変数・関数に型を付ける |
| Day 17 | 基本型（string, number, boolean） | Book の各プロパティ |
| Day 18 | 関数の型 | 検索・貸出・返却の各関数 |
| Day 19 | interface | Book interface の定義 |
| Day 20 | 型エイリアス、Union型 | BookStatus の定義 |
| Day 21 | 型の絞り込み | ステータスに応じた処理分岐 |
| Day 22 | ジェネリクス | SearchResult<T> の定義 |

## ミニプロジェクト: 図書館の蔵書管理システム

### システムの概要

以下の機能を持つ蔵書管理システムを作ります。

1. **蔵書データの型定義** - Book interface、BookStatus Union型
2. **検索機能** - タイトルや著者で本を検索する（ジェネリックな SearchResult 型を使用）
3. **貸出機能** - 本のステータスを「貸出中」に変更する（型ガードで状態チェック）
4. **返却機能** - 本のステータスを「利用可能」に変更する
5. **統計機能** - 蔵書の統計情報を返す

### 型設計のポイント

```typescript
// Union型でステータスを管理（Day 20）
type BookStatus = "available" | "borrowed" | "reserved" | "maintenance";

// interface で本の型を定義（Day 19）
interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  status: BookStatus;
  borrower?: string; // 任意プロパティ（貸出中のみ）
}

// ジェネリクスで汎用的な検索結果型（Day 22）
type SearchResult<T> = {
  query: string;
  results: T[];
  totalCount: number;
};

// 操作結果の型（Day 22 の discriminated union + ジェネリクス）
type OperationResult =
  | { success: true; message: string }
  | { success: false; error: string };
```

### 関数設計のポイント

```typescript
// 関数の型注釈（Day 18）
function searchBooks(books: Book[], query: string): SearchResult<Book> { ... }

// 型の絞り込み（Day 21）を使ったステータスチェック
function isAvailable(book: Book): book is Book & { status: "available" } {
  return book.status === "available";
}
```

---

# 演習パート

## 演習: 図書館の蔵書管理システムを作ろう

Day 16〜22 で学んだTypeScriptの概念を総動員して、図書館の蔵書管理システムを完成させましょう。

### 要件

**Step 1: 型定義**
- `BookStatus` 型エイリアス（"available" | "borrowed" | "reserved" | "maintenance"）
- `Book` interface（id, title, author, year, status, borrower?）
- `SearchResult<T>` ジェネリック型
- `OperationResult` 型（成功/失敗の discriminated union）

**Step 2: 検索関数**
- `searchBooks(books, query)` - タイトルまたは著者にqueryが含まれる本を検索
- `findBookById(books, id)` - IDで本を検索（見つからなければ undefined）

**Step 3: 貸出・返却関数**
- `borrowBook(books, bookId, borrowerName)` - 本を貸し出す（available のときのみ）
- `returnBook(books, bookId)` - 本を返却する（borrowed のときのみ）

**Step 4: 統計関数**
- `getLibraryStats(books)` - ステータスごとの冊数を集計して返す

### ファイルパス
- 演習ファイル: `exercises/exercise.ts`
- 解答ファイル: `exercises/answer.ts`
- 実行コマンド: `npx tsx exercises/exercise.ts`

### ヒント

<details>
<summary>ヒント1: 検索関数の実装</summary>

`filter` と `includes` を組み合わせましょう。大文字小文字を無視するには `toLowerCase()` を使います。
```typescript
const results = books.filter(
  (book) =>
    book.title.toLowerCase().includes(query.toLowerCase()) ||
    book.author.toLowerCase().includes(query.toLowerCase())
);
```
</details>

<details>
<summary>ヒント2: 貸出関数のステータスチェック</summary>

型ガードまたは直接比較でステータスを確認します。配列は参照型なので、元の配列を直接変更するか、新しい配列を返すか決めましょう。
```typescript
const book = books.find((b) => b.id === bookId);
if (!book) return { success: false, error: "本が見つかりません" };
if (book.status !== "available") return { success: false, error: "貸出できません" };
```
</details>

<details>
<summary>ヒント3: 統計関数の実装</summary>

`reduce` または `for...of` でステータスごとにカウントしましょう。
```typescript
function getLibraryStats(books: Book[]) {
  return {
    total: books.length,
    available: books.filter((b) => b.status === "available").length,
    borrowed: books.filter((b) => b.status === "borrowed").length,
    // ...
  };
}
```
</details>

---

# クイズ

## Q1. interface と型エイリアスの使い分けについて

以下のうち、interface で定義するのが適切なものはどれ？

- a) `"available" | "borrowed" | "reserved"`
- b) `{ id: number; title: string; author: string }`
- c) `string | number`
- d) `true | false`

**答え: b) { id: number; title: string; author: string }**
オブジェクトの形状（構造）を定義するには interface が適しています。Union型（a, c, d）は型エイリアス（type）で定義します。

## Q2. ジェネリクスの活用について

```typescript
type SearchResult<T> = {
  query: string;
  results: T[];
  totalCount: number;
};
```

この型を `Book` で使う場合、`results` プロパティの型は？

- a) any[]
- b) T[]
- c) Book[]
- d) unknown[]

**答え: c) Book[]**
`SearchResult<Book>` とすると、T が Book に置き換わるため、`results` は `Book[]` 型になります。

## Q3. discriminated union の型絞り込みについて

```typescript
type OperationResult =
  | { success: true; message: string }
  | { success: false; error: string };

function handleResult(result: OperationResult): void {
  if (result.success) {
    console.log(result.message);  // (A)
    console.log(result.error);    // (B)
  }
}
```

(A) と (B) のうち、コンパイルエラーになるのは？

- a) (A) のみ
- b) (B) のみ
- c) 両方エラー
- d) どちらもエラーにならない

**答え: b) (B) のみ**
`result.success` が `true` の場合、result は `{ success: true; message: string }` に絞り込まれます。この型には `error` プロパティが存在しないため、(B) がエラーになります。

---

# まとめ

## 今日学んだこと
- Day 16〜22 で学んだTypeScriptの概念を**実践的なプロジェクト**で統合的に使う方法
- **型設計**の考え方（どの概念をどこで使うか）
- **Union型 + discriminated union** によるステータス管理
- **ジェネリクス** による再利用可能な型定義
- **型ガード** を活用した安全な状態遷移

## 次回予告
次回（Day 24）では**クラス**を学びます。TypeScriptのクラスでは、アクセス修飾子（public/private/protected）やinterfaceとの連携（implements）など、型システムの力を活かしたオブジェクト指向プログラミングができます。
