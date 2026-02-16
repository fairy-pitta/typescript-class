// ============================================
// Day 7 模範解答: ユーザープロフィール管理
// ============================================

// --- 関数1: createProfile ---
// 名前、年齢、趣味の配列を受け取り、プロフィールオブジェクトを返す
function createProfile(name, age, hobbies) {
  return {
    name: name,
    age: age,
    hobbies: hobbies
  };
}

// --- 関数2: showProfile ---
// プロフィールオブジェクトの情報を表示する
function showProfile(profile) {
  console.log("名前: " + profile.name);
  console.log("年齢: " + profile.age + "歳");
  console.log("趣味: " + profile.hobbies.join(", "));
}

// --- 関数3: addHobby ---
// プロフィールに趣味を追加する
function addHobby(profile, hobby) {
  profile.hobbies.push(hobby);
}

// --- 関数4: updateAge ---
// プロフィールの年齢を更新する
function updateAge(profile, newAge) {
  profile.age = newAge;
}

// --- 関数5: showAllKeys ---
// プロフィールオブジェクトの全キーを表示する
function showAllKeys(profile) {
  const keys = Object.keys(profile);
  console.log("プロフィールのキー: " + keys.join(", "));
}

// ============================================
// テストコード
// ============================================

console.log("=== ユーザープロフィール管理テスト ===");
console.log("");

// プロフィールを作成
const myProfile = createProfile("田中太郎", 25, ["読書", "映画鑑賞"]);

console.log("--- 作成直後 ---");
showProfile(myProfile);
console.log("");

// 趣味を追加
addHobby(myProfile, "料理");
addHobby(myProfile, "ゲーム");

console.log("--- 趣味追加後 ---");
showProfile(myProfile);
console.log("");

// 年齢を更新
updateAge(myProfile, 26);

console.log("--- 年齢更新後 ---");
showProfile(myProfile);
console.log("");

// 全キーを表示
showAllKeys(myProfile);
