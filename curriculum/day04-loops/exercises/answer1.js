// ============================================
// Day 4 演習: FizzBuzz（模範解答）
// ============================================
// 実行方法: node exercises/answer1.js
// ============================================

// --- for文で FizzBuzz（1〜100）---

console.log("=== FizzBuzz (for文) ===");

for (let i = 1; i <= 100; i++) {
  if (i % 15 === 0) {
    // 15の倍数（3と5の両方の倍数）→ FizzBuzz
    // 重要：この判定を最初に書く！
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    // 3の倍数 → Fizz
    console.log("Fizz");
  } else if (i % 5 === 0) {
    // 5の倍数 → Buzz
    console.log("Buzz");
  } else {
    // それ以外 → 数をそのまま表示
    console.log(i);
  }
}

// --- ボーナス: while文で FizzBuzz ---

console.log("\n=== FizzBuzz (while文) ===");

let num = 1;
while (num <= 100) {
  if (num % 15 === 0) {
    console.log("FizzBuzz");
  } else if (num % 3 === 0) {
    console.log("Fizz");
  } else if (num % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(num);
  }
  num++; // カウンタを増やすのを忘れずに！
}

// --- おまけ: 別のアプローチ（文字列を組み立てる方法） ---

console.log("\n=== FizzBuzz (文字列組み立て版) ===");

for (let i = 1; i <= 30; i++) {
  // 空文字列から始めて、条件に応じて文字列を追加していく
  let output = "";

  if (i % 3 === 0) {
    output += "Fizz";
  }
  if (i % 5 === 0) {
    output += "Buzz";
  }

  // output が空文字列なら（3の倍数でも5の倍数でもない）数を表示
  // output に何か入っていればそれを表示
  console.log(output || i);
}
