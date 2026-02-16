// Day 30: 模範解答 - 共有型定義
// このファイルはサーバーとクライアントで共有する型を定義します

// TODOアイテムの型
export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

// TODO作成時のリクエストボディ
export interface CreateTodoRequest {
  title: string;
}

// APIレスポンスの共通型（ジェネリクス）
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
