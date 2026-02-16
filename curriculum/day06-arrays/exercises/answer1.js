// ============================================
// Day 6 模範解答: 買い物リスト管理
// ============================================

// 買い物リスト（配列）
const shoppingList = [];

// --- 関数1: addItem ---
// リストの末尾にアイテムを追加する関数
function addItem(list, item) {
  list.push(item);
}

// --- 関数2: removeLastItem ---
// リストの末尾からアイテムを削除して、削除したアイテムを返す関数
function removeLastItem(list) {
  return list.pop();
}

// --- 関数3: removeFirstItem ---
// リストの先頭からアイテムを削除して、削除したアイテムを返す関数
function removeFirstItem(list) {
  return list.shift();
}

// --- 関数4: getItemCount ---
// リストのアイテム数を返す関数
function getItemCount(list) {
  return list.length;
}

// --- 関数5: showList ---
// リストの中身を番号付きで表示する関数
function showList(list) {
  list.forEach(function(item, index) {
    console.log((index + 1) + ". " + item);
  });
}

// --- 関数6: hasItem ---
// リストに指定したアイテムがあるか確認する関数
function hasItem(list, item) {
  return list.includes(item);
}

// ============================================
// テストコード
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
