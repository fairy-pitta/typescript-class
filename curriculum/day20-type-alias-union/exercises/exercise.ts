// ==========================================
// Day 20: type aliasとunion型 - 演習
// ==========================================
// APIレスポンスと信号機の型を定義しよう！
// 実行: npx tsx exercises/exercise.ts
// ==========================================

// ==========================================
// パート1: 信号機の状態を管理しよう
// ==========================================

// TODO: 信号機の色をリテラル型で定義してください
// "red" | "yellow" | "green"
// type TrafficLight = ...

// TODO: 信号機の色に応じたアクションを返す関数を作成してください
// 引数: light: TrafficLight
// 戻り値: string
// red → "止まってください"
// yellow → "注意してください"
// green → "進んでください"
function getAction(light) {
  // TODO: switchを使って実装してください
}

// TODO: 信号機の次の色を返す関数を作成してください
// 引数: current: TrafficLight
// 戻り値: TrafficLight
// red → green, green → yellow, yellow → red
function nextLight(current) {
  // TODO: 実装してください
}

console.log("=== パート1: 信号機 ===");
// TODO: 以下のコメントを外して動作確認してください
// const lights: TrafficLight[] = ["red", "yellow", "green"];
// lights.forEach((light) => {
//   console.log(`${light}: ${getAction(light)} → 次は ${nextLight(light)}`);
// });
console.log("");

// ==========================================
// パート2: APIレスポンスの型を定義しよう
// ==========================================

// TODO: ユーザーデータの型を定義してください
// type UserData = {
//   id: number;
//   name: string;
//   email: string;
// };

// TODO: 成功レスポンスの型を定義してください
// type SuccessResponse = {
//   status: "success";   ← リテラル型
//   data: UserData;
//   timestamp: string;
// };

// TODO: エラーレスポンスの型を定義してください
// type ErrorResponse = {
//   status: "error";     ← リテラル型
//   errorCode: number;
//   message: string;
//   timestamp: string;
// };

// TODO: APIレスポンスのunion型を定義してください
// type ApiResponse = SuccessResponse | ErrorResponse;

// TODO: レスポンスを処理する関数を作成してください
// 引数: response: ApiResponse
// 戻り値: void
// statusが"success"の場合: "成功: ユーザー名 (email)" と表示
// statusが"error"の場合: "エラー[コード]: メッセージ" と表示
function handleResponse(response) {
  // TODO: statusの値で分岐して処理してください
}

// テストデータ
const successResponse = {
  status: "success" as const,
  data: {
    id: 1,
    name: "田中太郎",
    email: "tanaka@example.com",
  },
  timestamp: "2024-01-15T10:30:00",
};

const errorResponse = {
  status: "error" as const,
  errorCode: 404,
  message: "ユーザーが見つかりません",
  timestamp: "2024-01-15T10:31:00",
};

console.log("=== パート2: APIレスポンス ===");
// TODO: 以下のコメントを外して動作確認してください
// handleResponse(successResponse);
// handleResponse(errorResponse);
console.log("");

// ==========================================
// パート3: 注文ステータスを管理しよう
// ==========================================

// TODO: 注文ステータスをリテラル型で定義してください
// "pending" | "confirmed" | "shipping" | "delivered" | "cancelled"
// type OrderStatus = ...

// TODO: 注文の型を定義してください（typeを使用）
// type Order = {
//   id: number;
//   productName: string;
//   quantity: number;
//   price: number;
//   status: OrderStatus;
// };

// TODO: 注文のステータスに応じたメッセージを返す関数を作成してください
// 引数: status: OrderStatus
// 戻り値: string
// pending → "注文を受け付けました"
// confirmed → "注文が確定しました"
// shipping → "配送中です"
// delivered → "配達完了しました"
// cancelled → "キャンセルされました"
function getStatusMessage(status) {
  // TODO: 実装してください
}

// TODO: 注文情報を表示する関数を作成してください
// 引数: order: Order
// 戻り値: void
function displayOrder(order) {
  // TODO: "注文#ID: 商品名 x個数 - 価格円 [ステータスメッセージ]" の形式で表示
}

// テストデータ
// TODO: 以下の注文データに型注釈を追加してください
const orders = [
  { id: 1, productName: "ノートPC", quantity: 1, price: 89800, status: "delivered" as const },
  { id: 2, productName: "マウス", quantity: 2, price: 2980, status: "shipping" as const },
  { id: 3, productName: "キーボード", quantity: 1, price: 12800, status: "pending" as const },
  { id: 4, productName: "モニター", quantity: 1, price: 45000, status: "cancelled" as const },
];

console.log("=== パート3: 注文ステータス ===");
// TODO: 以下のコメントを外して動作確認してください
// orders.forEach(displayOrder);
console.log("");

// ==========================================
// パート4: intersection型で型を組み合わせよう
// ==========================================

// TODO: 基本情報の型を定義してください
// type BasicInfo = {
//   name: string;
//   email: string;
// };

// TODO: 住所情報の型を定義してください
// type AddressInfo = {
//   prefecture: string;（都道府県）
//   city: string;（市区町村）
//   zipCode: string;（郵便番号）
// };

// TODO: 会社情報の型を定義してください
// type CompanyInfo = {
//   companyName: string;
//   department: string;（部署）
// };

// TODO: intersection型で「個人の連絡先」を定義してください
// BasicInfo & AddressInfo
// type PersonalContact = ...

// TODO: intersection型で「ビジネスの連絡先」を定義してください
// BasicInfo & AddressInfo & CompanyInfo
// type BusinessContact = ...

// TODO: 連絡先の型をunion型で定義してください
// type Contact = PersonalContact | BusinessContact;

// TODO: 連絡先を表示する関数を作成してください
// 引数: contact: Contact
// 戻り値: void
function displayContact(contact) {
  // TODO: 基本情報と住所を表示
  // CompanyInfoがある場合は会社情報も表示
  // ヒント: "companyName" in contact で判定できる
}

console.log("=== パート4: intersection型 ===");
// TODO: 以下のコメントを外して動作確認してください
// const personal: PersonalContact = {
//   name: "田中太郎",
//   email: "tanaka@example.com",
//   prefecture: "東京都",
//   city: "渋谷区",
//   zipCode: "150-0001",
// };
//
// const business: BusinessContact = {
//   name: "佐藤花子",
//   email: "sato@company.com",
//   prefecture: "大阪府",
//   city: "大阪市",
//   zipCode: "530-0001",
//   companyName: "テック株式会社",
//   department: "開発部",
// };
//
// displayContact(personal);
// displayContact(business);
console.log("");

console.log("全ての演習が完了しました！");
