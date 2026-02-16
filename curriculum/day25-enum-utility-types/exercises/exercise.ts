// ============================================
// Day 25 演習: ユーザー設定画面の型設計
// ============================================
// Enum とユーティリティ型を使って、
// ユーザー設定画面の型を設計しましょう。
//
// 実行コマンド: npx tsx exercises/exercise.ts
// ============================================

// --- Step 1: Enum の定義 ---

// TODO: Theme 文字列 Enum を定義してください
// Light = "light", Dark = "dark", System = "system"
//
// enum Theme {
//   ...
// }

// TODO: Language 文字列 Enum を定義してください
// Japanese = "ja", English = "en", Chinese = "zh"
//
// enum Language {
//   ...
// }

// --- Step 2: UserSettings interface ---

// TODO: UserSettings interface を定義してください
// プロパティ:
//   userId: number（読み取り専用 → readonly）
//   username: string
//   theme: Theme
//   language: Language
//   emailNotifications: boolean
//   pushNotifications: boolean
//   fontSize: number
//   createdAt: string（読み取り専用 → readonly）
//
// interface UserSettings {
//   ...
// }

// --- Step 3: Partial で部分更新型 ---

// TODO: UserSettingsUpdate 型を定義してください
// Partial<UserSettings> を使って、すべてのプロパティをオプショナルにする
//
// type UserSettingsUpdate = ...

// TODO: updateSettings 関数を実装してください
// 現在の設定と更新内容を受け取り、マージした新しい設定を返す
// スプレッド構文（...）を使うとオブジェクトをマージできます
//
// function updateSettings(
//   current: UserSettings,
//   updates: UserSettingsUpdate
// ): UserSettings {
//   ...
// }

// --- Step 4: Pick で表示用の型 ---

// TODO: DisplaySettings 型を定義してください
// UserSettings から theme と language と fontSize だけを選択する
//
// type DisplaySettings = ...

// TODO: NotificationSettings 型を定義してください
// UserSettings から emailNotifications と pushNotifications だけを選択する
//
// type NotificationSettings = ...

// --- Step 5: Omit で保存用の型 ---

// TODO: SaveableSettings 型を定義してください
// UserSettings から userId と createdAt を除外する
// （読み取り専用フィールドはユーザーが変更できないので保存対象外）
//
// type SaveableSettings = ...

// --- Step 6: Record で設定説明マップ ---

// TODO: SettingsLabels 型を定義してください
// Record を使って、UserSettings のキーをキー、string を値とする型を作る
// ※ keyof UserSettings を使います
//
// type SettingsLabels = ...

// TODO: settingsLabels オブジェクトを作成してください
// 各設定項目の日本語ラベルを格納する
//
// const settingsLabels: SettingsLabels = {
//   userId: "ユーザーID",
//   username: "ユーザー名",
//   theme: "テーマ",
//   language: "言語",
//   emailNotifications: "メール通知",
//   pushNotifications: "プッシュ通知",
//   fontSize: "フォントサイズ",
//   createdAt: "作成日",
// };

// --- Step 7: ReturnType の活用 ---

// TODO: getDefaultSettings 関数を実装してください
// デフォルトの UserSettings を返す関数
//
// function getDefaultSettings(): UserSettings {
//   return {
//     userId: 0,
//     username: "ゲスト",
//     theme: Theme.System,
//     language: Language.Japanese,
//     emailNotifications: true,
//     pushNotifications: false,
//     fontSize: 16,
//     createdAt: new Date().toISOString(),
//   };
// }

// TODO: DefaultSettings 型を ReturnType で定義してください
// type DefaultSettings = ReturnType<typeof getDefaultSettings>;

// --- テスト用コード ---
// すべて実装できたら、以下のコメントを解除して実行してみましょう。

// // デフォルト設定の作成
// const defaultSettings = getDefaultSettings();
// console.log("=== デフォルト設定 ===");
// console.log(defaultSettings);
//
// // 部分更新
// console.log("\n=== 設定の部分更新 ===");
// const updated = updateSettings(defaultSettings, {
//   theme: Theme.Dark,
//   fontSize: 18,
//   username: "太郎",
// });
// console.log(updated);
//
// // 表示用の型
// console.log("\n=== 表示設定 ===");
// const displaySettings: DisplaySettings = {
//   theme: updated.theme,
//   language: updated.language,
//   fontSize: updated.fontSize,
// };
// console.log(displaySettings);
//
// // 通知設定
// console.log("\n=== 通知設定 ===");
// const notifSettings: NotificationSettings = {
//   emailNotifications: updated.emailNotifications,
//   pushNotifications: updated.pushNotifications,
// };
// console.log(notifSettings);
//
// // 保存用の型（userId と createdAt を除外）
// console.log("\n=== 保存可能な設定 ===");
// const { userId, createdAt, ...saveableSettings } = updated;
// const saveable: SaveableSettings = saveableSettings;
// console.log(saveable);
//
// // 設定ラベルの表示
// console.log("\n=== 設定ラベル ===");
// for (const [key, label] of Object.entries(settingsLabels)) {
//   console.log(`  ${key}: ${label}`);
// }
