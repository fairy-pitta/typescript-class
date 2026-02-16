// Day 26: 模範解答 - ファイル行数・文字数カウントCLIツール
// 実行方法: npx tsx exercises/answer1.ts exercises/sample.txt

import fs from "fs";
import path from "path";

// コマンドライン引数からファイルパスを取得
const filePath = process.argv[2];

// 引数がない場合のエラーハンドリング
if (!filePath) {
  console.error("エラー: ファイルパスを指定してください");
  console.error("使い方: npx tsx exercises/answer1.ts <ファイルパス>");
  process.exit(1);
}

// ファイルの存在チェック
if (!fs.existsSync(filePath)) {
  console.error(`エラー: ファイル '${filePath}' が見つかりません`);
  process.exit(1);
}

// ファイルを読み込む
const content: string = fs.readFileSync(filePath, "utf-8");

// 行の配列を作る
const lines: string[] = content.split("\n");

// 各種カウントを計算
const lineCount: number = lines.length;
const charCountWithSpaces: number = content.length;
const charCountWithoutSpaces: number = content.replace(/\s/g, "").length;
const emptyLineCount: number = lines.filter((line) => line.trim() === "").length;

// 結果を表示
console.log("=== ファイル解析結果 ===");
console.log(`ファイル名: ${path.basename(filePath)}`);
console.log(`行数: ${lineCount}`);
console.log(`文字数（空白・改行含む）: ${charCountWithSpaces}`);
console.log(`文字数（空白・改行除く）: ${charCountWithoutSpaces}`);
console.log(`空行数: ${emptyLineCount}`);
