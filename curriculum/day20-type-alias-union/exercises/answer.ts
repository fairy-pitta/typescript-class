// ==========================================
// Day 20: type aliasとunion型 - 模範解答
// ==========================================
// 実行: npx tsx exercises/answer.ts
// ==========================================

// ==========================================
// パート1: 信号機の状態を管理しよう
// ==========================================

// 信号機の色をリテラル型で定義
type TrafficLight = "red" | "yellow" | "green";

// 信号機の色に応じたアクションを返す関数
function getAction(light: TrafficLight): string {
  switch (light) {
    case "red":
      return "止まってください";
    case "yellow":
      return "注意してください";
    case "green":
      return "進んでください";
  }
}

// 信号機の次の色を返す関数
function nextLight(current: TrafficLight): TrafficLight {
  switch (current) {
    case "red":
      return "green";
    case "green":
      return "yellow";
    case "yellow":
      return "red";
  }
}

console.log("=== パート1: 信号機 ===");
const lights: TrafficLight[] = ["red", "yellow", "green"];
lights.forEach((light) => {
  console.log(`${light}: ${getAction(light)} → 次は ${nextLight(light)}`);
});
console.log("");

// ==========================================
// パート2: APIレスポンスの型を定義しよう
// ==========================================

// ユーザーデータの型
type UserData = {
  id: number;
  name: string;
  email: string;
};

// 成功レスポンスの型
type SuccessResponse = {
  status: "success";
  data: UserData;
  timestamp: string;
};

// エラーレスポンスの型
type ErrorResponse = {
  status: "error";
  errorCode: number;
  message: string;
  timestamp: string;
};

// APIレスポンスのunion型
type ApiResponse = SuccessResponse | ErrorResponse;

// レスポンスを処理する関数
function handleResponse(response: ApiResponse): void {
  if (response.status === "success") {
    console.log(`成功: ${response.data.name} (${response.data.email})`);
  } else {
    console.log(`エラー[${response.errorCode}]: ${response.message}`);
  }
}

// テストデータ
const successResponse: SuccessResponse = {
  status: "success",
  data: {
    id: 1,
    name: "田中太郎",
    email: "tanaka@example.com",
  },
  timestamp: "2024-01-15T10:30:00",
};

const errorResponse: ErrorResponse = {
  status: "error",
  errorCode: 404,
  message: "ユーザーが見つかりません",
  timestamp: "2024-01-15T10:31:00",
};

console.log("=== パート2: APIレスポンス ===");
handleResponse(successResponse);
handleResponse(errorResponse);
console.log("");

// ==========================================
// パート3: 注文ステータスを管理しよう
// ==========================================

// 注文ステータスのリテラル型
type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipping"
  | "delivered"
  | "cancelled";

// 注文の型
type Order = {
  id: number;
  productName: string;
  quantity: number;
  price: number;
  status: OrderStatus;
};

// ステータスに応じたメッセージを返す関数
function getStatusMessage(status: OrderStatus): string {
  switch (status) {
    case "pending":
      return "注文を受け付けました";
    case "confirmed":
      return "注文が確定しました";
    case "shipping":
      return "配送中です";
    case "delivered":
      return "配達完了しました";
    case "cancelled":
      return "キャンセルされました";
  }
}

// 注文情報を表示する関数
function displayOrder(order: Order): void {
  const message = getStatusMessage(order.status);
  console.log(
    `注文#${order.id}: ${order.productName} x${order.quantity} - ${order.price}円 [${message}]`
  );
}

// テストデータ
const orders: Order[] = [
  {
    id: 1,
    productName: "ノートPC",
    quantity: 1,
    price: 89800,
    status: "delivered",
  },
  {
    id: 2,
    productName: "マウス",
    quantity: 2,
    price: 2980,
    status: "shipping",
  },
  {
    id: 3,
    productName: "キーボード",
    quantity: 1,
    price: 12800,
    status: "pending",
  },
  {
    id: 4,
    productName: "モニター",
    quantity: 1,
    price: 45000,
    status: "cancelled",
  },
];

console.log("=== パート3: 注文ステータス ===");
orders.forEach(displayOrder);
console.log("");

// ==========================================
// パート4: intersection型で型を組み合わせよう
// ==========================================

// 基本情報の型
type BasicInfo = {
  name: string;
  email: string;
};

// 住所情報の型
type AddressInfo = {
  prefecture: string;
  city: string;
  zipCode: string;
};

// 会社情報の型
type CompanyInfo = {
  companyName: string;
  department: string;
};

// intersection型で「個人の連絡先」を定義
type PersonalContact = BasicInfo & AddressInfo;

// intersection型で「ビジネスの連絡先」を定義
type BusinessContact = BasicInfo & AddressInfo & CompanyInfo;

// 連絡先のunion型
type Contact = PersonalContact | BusinessContact;

// 連絡先を表示する関数
function displayContact(contact: Contact): void {
  console.log(`名前: ${contact.name}`);
  console.log(`メール: ${contact.email}`);
  console.log(`住所: 〒${contact.zipCode} ${contact.prefecture}${contact.city}`);

  // companyNameプロパティがあるかどうかで判定
  if ("companyName" in contact) {
    console.log(`会社: ${contact.companyName} ${contact.department}`);
  }
  console.log("---");
}

console.log("=== パート4: intersection型 ===");
const personal: PersonalContact = {
  name: "田中太郎",
  email: "tanaka@example.com",
  prefecture: "東京都",
  city: "渋谷区",
  zipCode: "150-0001",
};

const business: BusinessContact = {
  name: "佐藤花子",
  email: "sato@company.com",
  prefecture: "大阪府",
  city: "大阪市",
  zipCode: "530-0001",
  companyName: "テック株式会社",
  department: "開発部",
};

displayContact(personal);
displayContact(business);
console.log("");

console.log("全ての演習が完了しました！");
