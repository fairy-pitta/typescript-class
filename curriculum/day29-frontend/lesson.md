---
day: 29
title: "フロントエンド概論"
prev: "day28-express-ts-2"
next: "day30-fullstack-mini-project"
estimated_minutes: 10
prerequisites: "TypeScriptの基本文法、DOM操作の概念（HTMLの基礎知識があると望ましい）"
---

# Day 29: フロントエンド概論

<!-- CLAUDE_INSTRUCTIONS
このレッスンを教える際の指針：

1. 対話の流れ
   - これまで学んだTypeScriptをブラウザで使う場面を紹介する
   - DOM（Document Object Model）の概念を「HTMLをJavaScript/TypeScriptから操作する仕組み」として説明
   - 基本的なDOM操作（要素の取得、作成、削除）を順番に学ぶ
   - イベントリスナーの仕組みと型を学ぶ
   - 最後にフロントエンドフレームワークの存在を紹介する

2. 重点ポイント
   - DOM操作の基本メソッド（getElementById, querySelector, createElement等）
   - TypeScriptでのDOM操作では型アサーションや null チェックが重要
   - イベントの型（MouseEvent, KeyboardEvent, Event）
   - addEventListener の使い方
   - このDayはコンセプト理解がメイン。ブラウザでの実行は補足的に扱う

3. つまずきやすいポイントへの対処法
   - 「document.getElementById が null を返す」→ null チェックの必要性を説明
   - 「HTMLInputElement って何？」→ HTML要素の型ヒエラルキーを簡潔に説明
   - 「TypeScriptをブラウザでどう動かす？」→ 通常はビルドツールを使うが、今回はコード理解が目的と伝える
   - フレームワークの紹介は深入りしすぎない。存在と役割を知る程度で十分

4. 演習は DOM 操作のコードを TypeScript で書くことが目的
   - 実際にブラウザで動かすのは optional
   - コードの理解と型の使い方に重点を置く
-->

## 理解パート

### DOMとは？

**DOM（Document Object Model）** は、HTMLドキュメントをプログラムから操作するための仕組みです。ブラウザがHTMLを読み込むと、各要素をオブジェクトとして表現したツリー構造（DOMツリー）を作ります。

```
document
  └── html
      ├── head
      │   └── title
      └── body
          ├── h1
          ├── p
          └── div
              ├── input
              └── button
```

JavaScriptやTypeScriptを使ってこのツリーにアクセスし、要素の追加・変更・削除ができます。

### 要素の取得

```typescript
// IDで要素を取得（1つだけ）
const title = document.getElementById("main-title");
// 戻り値の型: HTMLElement | null

// CSSセレクタで要素を取得（最初の1つ）
const button = document.querySelector(".submit-btn");
// 戻り値の型: Element | null

// CSSセレクタで複数要素を取得
const items = document.querySelectorAll(".list-item");
// 戻り値の型: NodeListOf<Element>
```

**TypeScriptでの注意点：** DOM要素の取得結果は `null` の可能性があるため、必ずnullチェックが必要です。

```typescript
// 方法1: if文でnullチェック
const title = document.getElementById("main-title");
if (title) {
  title.textContent = "新しいタイトル";
}

// 方法2: 型アサーション（要素が存在することが確実な場合）
const input = document.getElementById("name-input") as HTMLInputElement;
input.value = "太郎";

// 方法3: Non-null assertion（! を使う。確実に存在する場合のみ）
const button = document.getElementById("submit-btn")!;
button.textContent = "送信";
```

### HTML要素の型

TypeScriptでは、HTML要素ごとに専用の型があります。

```typescript
// 一般的なHTML要素
const div = document.querySelector("div") as HTMLDivElement;
const span = document.querySelector("span") as HTMLSpanElement;
const paragraph = document.querySelector("p") as HTMLParagraphElement;

// フォーム関連の要素
const input = document.querySelector("input") as HTMLInputElement;
console.log(input.value); // 入力値を取得

const select = document.querySelector("select") as HTMLSelectElement;
console.log(select.value); // 選択値を取得

const form = document.querySelector("form") as HTMLFormElement;

// ボタン
const button = document.querySelector("button") as HTMLButtonElement;
button.disabled = true; // ボタンを無効化

// リンク
const link = document.querySelector("a") as HTMLAnchorElement;
console.log(link.href); // URLを取得
```

### 要素の作成と追加

```typescript
// 新しい要素を作成
const li = document.createElement("li");
li.textContent = "新しいアイテム";
li.className = "list-item";

// 親要素に追加
const list = document.getElementById("todo-list");
if (list) {
  list.appendChild(li);
}

// HTMLを直接設定（XSSに注意！ユーザー入力をそのまま入れないこと）
const container = document.getElementById("content");
if (container) {
  container.innerHTML = "<h2>タイトル</h2><p>本文</p>";
}
```

### 要素の削除

```typescript
// 要素自身を削除
const item = document.getElementById("item-1");
if (item) {
  item.remove();
}

// 親要素から子要素を削除
const list = document.getElementById("todo-list");
const firstChild = list?.firstElementChild;
if (list && firstChild) {
  list.removeChild(firstChild);
}
```

### イベントリスナー

ユーザーの操作（クリック、入力、キーボード等）に反応する処理を登録できます。

```typescript
// クリックイベント
const button = document.getElementById("my-button");
if (button) {
  button.addEventListener("click", (event: MouseEvent) => {
    console.log("ボタンがクリックされました！");
    console.log(`座標: (${event.clientX}, ${event.clientY})`);
  });
}

// キーボードイベント
const input = document.getElementById("search-input") as HTMLInputElement;
if (input) {
  input.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Enter") {
      console.log(`検索: ${input.value}`);
    }
  });
}

// フォームの送信イベント
const form = document.getElementById("my-form") as HTMLFormElement;
if (form) {
  form.addEventListener("submit", (event: Event) => {
    event.preventDefault(); // デフォルトの送信動作を防ぐ
    console.log("フォームが送信されました");
  });
}

// 入力値の変更イベント
const nameInput = document.getElementById("name") as HTMLInputElement;
if (nameInput) {
  nameInput.addEventListener("input", (event: Event) => {
    const target = event.target as HTMLInputElement;
    console.log(`入力値: ${target.value}`);
  });
}
```

### イベントの型一覧

| イベント名 | 型 | 用途 |
|---|---|---|
| click | MouseEvent | クリック |
| dblclick | MouseEvent | ダブルクリック |
| mouseover | MouseEvent | マウスオーバー |
| keydown | KeyboardEvent | キーを押した |
| keyup | KeyboardEvent | キーを離した |
| input | Event | 入力値の変更 |
| change | Event | 値の確定変更 |
| submit | Event / SubmitEvent | フォーム送信 |
| focus | FocusEvent | フォーカス取得 |
| blur | FocusEvent | フォーカス喪失 |

### HTML + TypeScript の連携例

実際のHTMLとTypeScriptの組み合わせ方を見てみましょう。

```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <title>カウンターアプリ</title>
</head>
<body>
  <h1>カウンター</h1>
  <p id="count-display">0</p>
  <button id="increment-btn">+1</button>
  <button id="decrement-btn">-1</button>
  <button id="reset-btn">リセット</button>

  <script src="counter.js"></script>
</body>
</html>
```

```typescript
// counter.ts（ビルドして counter.js にする想定）
let count = 0;

const display = document.getElementById("count-display")!;
const incrementBtn = document.getElementById("increment-btn")!;
const decrementBtn = document.getElementById("decrement-btn")!;
const resetBtn = document.getElementById("reset-btn")!;

const updateDisplay = (): void => {
  display.textContent = String(count);
};

incrementBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});

decrementBtn.addEventListener("click", () => {
  count--;
  updateDisplay();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});
```

### フロントエンドフレームワークの紹介

実際の開発では、DOM操作を直接行うのではなく、フレームワークやライブラリを使うのが一般的です。TypeScriptと相性の良いフレームワークを紹介します。

#### React
最も人気のあるUIライブラリ。**JSX/TSX** という構文でUIを宣言的に記述します。

```typescript
// React + TypeScript の例（参考）
interface Props {
  name: string;
  age: number;
}

const UserCard = ({ name, age }: Props) => {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age}歳</p>
    </div>
  );
};
```

#### Vue.js
テンプレートベースのフレームワーク。Vue 3 は TypeScript サポートが充実しています。

#### Svelte
コンパイル時に最適化されるフレームワーク。ランタイムが小さく高速です。

#### Angular
Google開発のフルスタックフレームワーク。TypeScript が標準言語です。

これらは今後の学習で深く学ぶことになります。まずはDOM操作の基本を理解しておくことが、フレームワークを理解する土台になります。

---

## 演習パート

### 演習: シンプルなTODOリスト（DOM操作）

TypeScriptでDOM操作のコードを書いて、TODOリストの仕組みを理解しましょう。

**ファイル:**
- `exercises/exercise1.ts` - TypeScriptコード（穴埋め）
- `exercises/index.html` - HTMLファイル

**要件：**
1. 入力欄にテキストを入力し、「追加」ボタンでTODOリストに追加する
2. 各TODOアイテムをクリックすると削除される
3. 入力が空の場合は追加しない

**注意：** この演習は DOM 操作の TypeScript コードを理解することが目的です。実際にブラウザで動かす場合は、TypeScriptをJavaScriptにコンパイルする必要があります。

**実行方法（理解用）：**
```bash
npx tsx exercises/exercise1.ts
```
※ DOM操作部分はNode.jsでは実行できませんが、TypeScriptの型チェックと構文の理解が目的です。

**ヒント1：**
`document.getElementById()` の戻り値は `HTMLElement | null` なので、`as HTMLInputElement` のように型アサーションを使うか、nullチェックを行いましょう。

**ヒント2：**
`document.createElement("li")` で新しいリスト要素を作り、`textContent` でテキストを設定してから、`appendChild()` で親要素に追加します。

**ヒント3：**
削除は要素の `addEventListener("click", ...)` で、クリック時に `element.remove()` を呼びます。

---

## クイズ

### Q1: `document.getElementById("my-id")` の戻り値の型は？

- A) HTMLElement
- B) HTMLElement | null
- C) Element
- D) string

<details>
<summary>答え</summary>
B) HTMLElement | null

指定したIDの要素が存在しない可能性があるため、`null` を含むunion型になります。TypeScriptではnullチェックまたは型アサーションが必要です。
</details>

### Q2: `<input>` 要素の入力値を取得する正しい方法は？

- A) `input.textContent`
- B) `input.innerHTML`
- C) `input.value`
- D) `input.text`

<details>
<summary>答え</summary>
C) `input.value`

`<input>` や `<textarea>` の値は `value` プロパティで取得します。`textContent` は要素内のテキストコンテンツ、`innerHTML` はHTMLコンテンツを取得するもので、input の入力値とは異なります。
</details>

### Q3: `event.preventDefault()` の役割は何ですか？

- A) イベントリスナーを削除する
- B) イベントの伝播を止める
- C) ブラウザのデフォルト動作を防ぐ
- D) イベントオブジェクトを初期化する

<details>
<summary>答え</summary>
C) ブラウザのデフォルト動作を防ぐ

例えば、フォームのsubmitイベントで `preventDefault()` を呼ぶと、ページのリロード（デフォルト動作）を防いで、JavaScript で独自の処理ができます。リンクのクリックでページ遷移を防ぐ場合にも使います。
</details>

---

## まとめ

### 今日学んだこと
- DOM（Document Object Model）はHTMLをプログラムから操作する仕組み
- `getElementById`、`querySelector` などで要素を取得できる
- TypeScriptでは取得した要素の `null` チェックや型アサーションが重要
- `createElement` で新しい要素を作り、`appendChild` で追加、`remove` で削除
- `addEventListener` でイベント（click, keydown 等）を処理できる
- イベントには `MouseEvent`、`KeyboardEvent` などの型がある
- React、Vue、Svelte、Angular といったフレームワークが実務では使われている

### 次回予告
**Day 30: フルスタックミニプロジェクト** では、30日間の集大成として、Express APIサーバーとHTMLクライアントを組み合わせた本格的なTODOアプリを完成させます。これまで学んだすべての知識を総動員しましょう！
