// ============================================
// Day 25 演習: ユーザー設定画面の型設計（模範解答）
// ============================================
// 実行コマンド: npx tsx exercises/answer.ts
// ============================================

// --- Step 1: Enum の定義 ---

enum Theme {
  Light = "light",
  Dark = "dark",
  System = "system",
}

enum Language {
  Japanese = "ja",
  English = "en",
  Chinese = "zh",
}

// --- Step 2: UserSettings interface ---

interface UserSettings {
  readonly userId: number;
  username: string;
  theme: Theme;
  language: Language;
  emailNotifications: boolean;
  pushNotifications: boolean;
  fontSize: number;
  readonly createdAt: string;
}

// --- Step 3: Partial で部分更新型 ---

// すべてのプロパティがオプショナルになる
type UserSettingsUpdate = Partial<UserSettings>;

// 現在の設定と更新内容をマージして新しい設定を返す
function updateSettings(
  current: UserSettings,
  updates: UserSettingsUpdate
): UserSettings {
  return { ...current, ...updates };
}

// --- Step 4: Pick で表示用の型 ---

// テーマ・言語・フォントサイズだけを選択
type DisplaySettings = Pick<UserSettings, "theme" | "language" | "fontSize">;

// 通知関連だけを選択
type NotificationSettings = Pick<UserSettings, "emailNotifications" | "pushNotifications">;

// --- Step 5: Omit で保存用の型 ---

// 読み取り専用フィールドを除外した保存用の型
type SaveableSettings = Omit<UserSettings, "userId" | "createdAt">;

// --- Step 6: Record で設定説明マップ ---

// UserSettings のキーをキー、string を値とする型
type SettingsLabels = Record<keyof UserSettings, string>;

// 各設定項目の日本語ラベル
const settingsLabels: SettingsLabels = {
  userId: "ユーザーID",
  username: "ユーザー名",
  theme: "テーマ",
  language: "言語",
  emailNotifications: "メール通知",
  pushNotifications: "プッシュ通知",
  fontSize: "フォントサイズ",
  createdAt: "作成日",
};

// --- Step 7: ReturnType の活用 ---

// デフォルト設定を返す関数
function getDefaultSettings(): UserSettings {
  return {
    userId: 0,
    username: "ゲスト",
    theme: Theme.System,
    language: Language.Japanese,
    emailNotifications: true,
    pushNotifications: false,
    fontSize: 16,
    createdAt: new Date().toISOString(),
  };
}

// ReturnType で関数の戻り値の型を取得
type DefaultSettings = ReturnType<typeof getDefaultSettings>;

// --- テスト用コード ---

// デフォルト設定の作成
const defaultSettings = getDefaultSettings();
console.log("=== デフォルト設定 ===");
console.log(defaultSettings);

// 部分更新
console.log("\n=== 設定の部分更新 ===");
const updated = updateSettings(defaultSettings, {
  theme: Theme.Dark,
  fontSize: 18,
  username: "太郎",
});
console.log(updated);

// 表示用の型
console.log("\n=== 表示設定 ===");
const displaySettings: DisplaySettings = {
  theme: updated.theme,
  language: updated.language,
  fontSize: updated.fontSize,
};
console.log(displaySettings);

// 通知設定
console.log("\n=== 通知設定 ===");
const notifSettings: NotificationSettings = {
  emailNotifications: updated.emailNotifications,
  pushNotifications: updated.pushNotifications,
};
console.log(notifSettings);

// 保存用の型（userId と createdAt を除外）
console.log("\n=== 保存可能な設定 ===");
const { userId, createdAt, ...saveableSettings } = updated;
const saveable: SaveableSettings = saveableSettings;
console.log(saveable);

// 設定ラベルの表示
console.log("\n=== 設定ラベル ===");
for (const [key, label] of Object.entries(settingsLabels)) {
  console.log(`  ${key}: ${label}`);
}
