// Day 29: 模範解答 - シンプルなTODOリスト（DOM操作）
//
// このコードは DOM 操作の TypeScript コードの模範解答です。
// ブラウザで動かす場合は exercises/answer-index.html と組み合わせます。
//
// Node.js 環境では DOM API が存在しないため直接実行はできませんが、
// TypeScript のコードとしての理解を目的としています。

// --- 要素の取得 ---

// 入力欄
const todoInput = document.getElementById("todo-input") as HTMLInputElement;

// 追加ボタン
const addBtn = document.getElementById("add-btn") as HTMLButtonElement;

// TODOリスト（ul要素）
const todoList = document.getElementById("todo-list") as HTMLUListElement;

// --- TODO追加の関数 ---

const addTodo = (): void => {
  // 入力値を取得してトリムする
  const text = todoInput.value.trim();

  // 空の場合は何もしない
  if (text === "") {
    return;
  }

  // 新しいli要素を作成
  const li = document.createElement("li");
  li.textContent = text;

  // クリックで削除するイベントリスナーを追加
  li.addEventListener("click", () => {
    li.remove();
  });

  // リストに追加
  todoList.appendChild(li);

  // 入力欄をクリアしてフォーカスを戻す
  todoInput.value = "";
  todoInput.focus();
};

// --- イベントリスナーの登録 ---

// 「追加」ボタンのクリックイベント
addBtn.addEventListener("click", () => {
  addTodo();
});

// Enter キーで追加
todoInput.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Enter") {
    addTodo();
  }
});

// 注意: このファイルは Node.js では実行できません
console.log("模範解答: DOM操作のTODOリストコードです。");
console.log("ブラウザで動作を確認するには answer-index.html を使ってください。");
