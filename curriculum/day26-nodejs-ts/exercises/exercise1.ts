// Day 26: 演習 - ファイル行数・文字数カウントCLIツール
// 実行方法: npx tsx exercises/exercise1.ts exercises/sample.txt

// TODO: fs と path をインポートしてください
// import ...
// import ...

// TODO: コマンドライン引数からファイルパスを取得してください
// ヒント: process.argv[2] を使います
const filePath = undefined; // ← ここを修正

// TODO: 引数がない場合のエラーハンドリングを実装してください
// - エラーメッセージを console.error で表示
// - 使い方（Usage）を表示
// - process.exit(1) で終了


// TODO: ファイルの存在チェックを実装してください
// ヒント: fs.existsSync() を使います
// - ファイルが存在しない場合はエラーメッセージを表示して終了


// TODO: ファイルを読み込んでください
// ヒント: fs.readFileSync() を使います。エンコーディングに "utf-8" を指定
const content = ""; // ← ここを修正

// TODO: 行の配列を作ってください
// ヒント: content.split("\n") を使います
const lines: string[] = []; // ← ここを修正

// TODO: 各種カウントを計算してください
const lineCount = 0;         // 行数（linesの長さ）
const charCountWithSpaces = 0; // 文字数（空白・改行含む）（contentの長さ）
const charCountWithoutSpaces = 0; // 文字数（空白・改行除く）
// ヒント: content.replace(/\s/g, "").length で空白を除いた文字数が得られます
const emptyLineCount = 0;   // 空行の数
// ヒント: lines.filter(line => line.trim() === "").length で空行を数えられます

// 結果を表示
console.log("=== ファイル解析結果 ===");
// TODO: 以下の情報を表示してください
// - ファイル名（path.basename() を使う）
// - 行数
// - 文字数（空白・改行含む）
// - 文字数（空白・改行除く）
// - 空行数
