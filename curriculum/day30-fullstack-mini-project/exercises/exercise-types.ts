// Day 30: 演習 - 共有型定義
// このファイルはサーバーとクライアントで共有する型を定義します

// TODO: Todo インターフェースを定義してください
// プロパティ:
//   id: number
//   title: string
//   completed: boolean
//   createdAt: string
export interface Todo {
  // ここに定義
}

// TODO: TODO作成時のリクエストボディの型を定義してください
// プロパティ:
//   title: string
export interface CreateTodoRequest {
  // ここに定義
}

// TODO: APIレスポンスの共通型を定義してください（ジェネリクスを使う）
// プロパティ:
//   success: boolean
//   data?: T（オプショナル）
//   error?: string（オプショナル）
// ヒント: export interface ApiResponse<T> { ... }
export interface ApiResponse<T> {
  // ここに定義
}
