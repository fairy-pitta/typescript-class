// ============================================
// Day 9 模範解答: クロージャでカウンターを作る
// ============================================

// --- createCounter ---
// 初期値を受け取り、カウンターオブジェクトを返す関数
function createCounter(initialValue) {
  // この変数がクロージャによって保持される
  let count = initialValue;

  return {
    // カウントを1増やし、現在のカウントを表示する
    increment: function() {
      count++;
      console.log(`カウント: ${count}`);
    },

    // カウントを1減らし、現在のカウントを表示する
    decrement: function() {
      count--;
      console.log(`カウント: ${count}`);
    },

    // カウントを初期値に戻し、リセットしたことを表示する
    reset: function() {
      count = initialValue;
      console.log(`リセットしました（カウント: ${count}）`);
    },

    // 現在のカウントを返す
    getCount: function() {
      return count;
    }
  };
}

// ============================================
// テストコード
// ============================================

console.log("=== カウンターテスト ===");
console.log("");

// カウンターを初期値0で作成
console.log("--- カウンターA（初期値: 0）---");
const counterA = createCounter(0);

counterA.increment(); // カウント: 1
counterA.increment(); // カウント: 2
counterA.increment(); // カウント: 3
counterA.decrement(); // カウント: 2
console.log("現在のカウント:", counterA.getCount()); // 2
counterA.reset();     // リセットしました（カウント: 0）
console.log("");

// カウンターを初期値10で作成
console.log("--- カウンターB（初期値: 10）---");
const counterB = createCounter(10);

counterB.increment(); // カウント: 11
counterB.increment(); // カウント: 12
console.log("現在のカウント:", counterB.getCount()); // 12
counterB.reset();     // リセットしました（カウント: 10）
console.log("");

// AとBは独立していることを確認
console.log("--- 独立性の確認 ---");
console.log("カウンターAのカウント:", counterA.getCount()); // 0
console.log("カウンターBのカウント:", counterB.getCount()); // 10
