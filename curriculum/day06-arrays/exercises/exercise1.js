// ============================================
// Day 6 演習: 買い物リスト管理
// ============================================
// 配列を使って買い物リストを管理するプログラムを作ろう。
// 各関数の中身を実装してください。
// ============================================

// 買い物リスト（配列）
const shoppingList = [];

// --- 関数1: addItem ---
// リストの末尾にアイテムを追加する関数
// ヒント: push メソッドを使おう
function addItem(list, item) {
  // ここにコードを書いてください

}

// --- 関数2: removeLastItem ---
// リストの末尾からアイテムを削除して、削除したアイテムを返す関数
// ヒント: pop メソッドを使おう
function removeLastItem(list) {
  // ここにコードを書いてください

}

// --- 関数3: removeFirstItem ---
// リストの先頭からアイテムを削除して、削除したアイテムを返す関数
// ヒント: shift メソッドを使おう
function removeFirstItem(list) {
  // ここにコードを書いてください

}

// --- 関数4: getItemCount ---
// リストのアイテム数を返す関数
// ヒント: length プロパティを使おう
function getItemCount(list) {
  // ここにコードを書いてください

}

// --- 関数5: showList ---
// リストの中身を番号付きで表示する関数
// 例: "1. りんご"
//     "2. バナナ"
// ヒント: forEach か for ループを使おう
//         インデックスは0から始まるが、表示は1からにしよう
function showList(list) {
  // ここにコードを書いてください

}

// --- 関数6: hasItem ---
// リストに指定したアイテムがあるか確認する関数
// あれば true、なければ false を返す
// ヒント: for ループで探すか、includes() メソッドを使おう
function hasItem(list, item) {
  // ここにコードを書いてください

}

// ============================================
// テストコード（実装後に実行して確認しよう）
// ============================================

console.log("=== 買い物リスト管理テスト ===");
console.log("");

// アイテムを追加
addItem(shoppingList, "りんご");
addItem(shoppingList, "バナナ");
addItem(shoppingList, "牛乳");
addItem(shoppingList, "パン");
addItem(shoppingList, "卵");

console.log("--- アイテム追加後 ---");
showList(shoppingList);
console.log("アイテム数:", getItemCount(shoppingList));
console.log("");

// 末尾のアイテムを削除
const removedLast = removeLastItem(shoppingList);
console.log("末尾から削除:", removedLast);

// 先頭のアイテムを削除
const removedFirst = removeFirstItem(shoppingList);
console.log("先頭から削除:", removedFirst);
console.log("");

console.log("--- 削除後 ---");
showList(shoppingList);
console.log("アイテム数:", getItemCount(shoppingList));
console.log("");

// アイテムの存在確認
console.log("「バナナ」はある？:", hasItem(shoppingList, "バナナ"));
console.log("「りんご」はある？:", hasItem(shoppingList, "りんご"));

// ============================================
// 期待される出力:
// === 買い物リスト管理テスト ===
//
// --- アイテム追加後 ---
// 1. りんご
// 2. バナナ
// 3. 牛乳
// 4. パン
// 5. 卵
// アイテム数: 5
//
// 末尾から削除: 卵
// 先頭から削除: りんご
//
// --- 削除後 ---
// 1. バナナ
// 2. 牛乳
// 3. パン
// アイテム数: 3
//
// 「バナナ」はある？: true
// 「りんご」はある？: false
// ============================================
