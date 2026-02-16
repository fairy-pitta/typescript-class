// Day 29: 演習 - シンプルなTODOリスト（DOM操作）
//
// この演習は DOM 操作のTypeScriptコードを理解することが目的です。
// Node.js環境では DOM API は使えないため、実行はできませんが、
// TypeScript の構文と DOM の型を学ぶ練習です。
//
// ブラウザで動かす場合は exercises/index.html と組み合わせて使います。

// --- 要素の取得 ---

// TODO: 以下の要素を取得してください
// ヒント: document.getElementById() を使い、適切な型アサーションを行う

// 入力欄（HTMLInputElement として取得）
// const todoInput = document.getElementById("todo-input") as HTMLInputElement;

// 追加ボタン
// const addBtn = document.getElementById("add-btn") as HTMLButtonElement;

// TODOリスト（ul要素）
// const todoList = document.getElementById("todo-list") as HTMLUListElement;

// --- TODO追加の関数 ---

// TODO: addTodo 関数を実装してください
// 要件:
// 1. todoInput.value から入力値を取得する
// 2. 入力値が空（trim() して空文字）なら何もしない
// 3. document.createElement("li") で新しいli要素を作成する
// 4. li要素の textContent に入力値を設定する
// 5. li要素にクリックイベントリスナーを追加し、クリックで自身を削除する
// 6. todoList に li要素を appendChild で追加する
// 7. 入力欄を空にする（todoInput.value = ""）

// const addTodo = (): void => {
//   ここに実装
// };

// --- イベントリスナーの登録 ---

// TODO: 「追加」ボタンのクリックイベントに addTodo を登録してください
// addBtn.addEventListener("click", ...);

// TODO: 入力欄で Enter キーが押されたときにも addTodo を実行するようにしてください
// ヒント: "keydown" イベントで event.key === "Enter" をチェック
// todoInput.addEventListener("keydown", ...);

// 注意: このファイルはNode.js環境では実行できません（DOM APIが存在しないため）
// TypeScriptの構文と型の理解が目的です。
console.log("この演習はDOM操作のコード理解が目的です。");
console.log("exercises/index.html と組み合わせてブラウザで動かすこともできます。");
console.log("模範解答は exercises/answer1.ts を参照してください。");
