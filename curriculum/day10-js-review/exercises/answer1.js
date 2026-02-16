// ============================================
// Day 10 模範解答: 簡易住所録
// ============================================

// 住所録データ（連絡先の配列）
const contacts = [];

// --- 関数1: addContact ---
// 新しい連絡先を追加する関数
function addContact(contacts, name, phone, email, address) {
  const contact = {
    name: name,
    phone: phone,
    email: email,
    address: address
  };
  contacts.push(contact);
  console.log(`${name} を追加しました`);
}

// --- 関数2: showContactDetail ---
// 1件の連絡先の詳細を表示する関数
function showContactDetail(contact) {
  console.log(`名前: ${contact.name}`);
  console.log(`電話: ${contact.phone}`);
  console.log(`メール: ${contact.email}`);
  console.log(`住所: ${contact.address}`);
}

// --- 関数3: showAllContacts ---
// 全連絡先を番号付きで一覧表示する関数
function showAllContacts(contacts) {
  if (contacts.length === 0) {
    console.log("連絡先がありません");
    return;
  }

  console.log(`=== 連絡先一覧（${contacts.length}件）===`);
  for (let i = 0; i < contacts.length; i++) {
    console.log(`${i + 1}. ${contacts[i].name} (${contacts[i].phone})`);
  }
}

// --- 関数4: findByName ---
// 名前でキーワード検索する関数（部分一致）
function findByName(contacts, keyword) {
  const results = [];
  const lowerKeyword = keyword.toLowerCase();

  for (let i = 0; i < contacts.length; i++) {
    const lowerName = contacts[i].name.toLowerCase();
    if (lowerName.includes(lowerKeyword)) {
      results.push(contacts[i]);
    }
  }

  return results;
}

// --- 関数5: removeByName ---
// 名前で連絡先を削除する関数（完全一致）
function removeByName(contacts, name) {
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].name === name) {
      contacts.splice(i, 1);
      console.log(`${name} を削除しました`);
      return;
    }
  }
  console.log(`${name} が見つかりませんでした`);
}

// --- 関数6: updatePhone ---
// 電話番号を更新する関数
function updatePhone(contacts, name, newPhone) {
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].name === name) {
      contacts[i].phone = newPhone;
      console.log(`${name} の電話番号を更新しました`);
      return;
    }
  }
  console.log(`${name} が見つかりませんでした`);
}

// --- 関数7: getContactCount ---
// 連絡先の総数を返す関数
function getContactCount(contacts) {
  return contacts.length;
}

// ============================================
// テストコード
// ============================================

console.log("========================================");
console.log("    簡易住所録 テスト");
console.log("========================================");
console.log("");

// --- 連絡先を追加 ---
console.log("--- 連絡先を追加 ---");
addContact(contacts, "田中太郎", "090-1234-5678", "taro@example.com", "東京都渋谷区");
addContact(contacts, "鈴木花子", "080-9876-5432", "hanako@example.com", "大阪府大阪市");
addContact(contacts, "佐藤次郎", "070-1111-2222", "jiro@example.com", "愛知県名古屋市");
addContact(contacts, "田中美咲", "090-3333-4444", "misaki@example.com", "東京都新宿区");
console.log("");

// --- 一覧表示 ---
console.log("--- 一覧表示 ---");
showAllContacts(contacts);
console.log("");

// --- 連絡先の総数 ---
console.log("--- 連絡先の総数 ---");
console.log("総数:", getContactCount(contacts));
console.log("");

// --- 名前で検索 ---
console.log("--- 名前で検索: 「田中」---");
const results = findByName(contacts, "田中");
console.log(`${results.length}件見つかりました:`);
for (let i = 0; i < results.length; i++) {
  console.log(`  - ${results[i].name}`);
}
console.log("");

// --- 詳細表示 ---
console.log("--- 詳細表示（検索結果の1件目）---");
if (results.length > 0) {
  showContactDetail(results[0]);
}
console.log("");

// --- 電話番号を更新 ---
console.log("--- 電話番号を更新 ---");
updatePhone(contacts, "鈴木花子", "080-0000-9999");
console.log("");

// --- 連絡先を削除 ---
console.log("--- 連絡先を削除 ---");
removeByName(contacts, "佐藤次郎");
removeByName(contacts, "山田五郎"); // 存在しない人
console.log("");

// --- 削除後の一覧表示 ---
console.log("--- 削除後の一覧表示 ---");
showAllContacts(contacts);
