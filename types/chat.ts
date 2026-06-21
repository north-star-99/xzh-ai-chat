export interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt?: number;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
  mode: string; // 关联的模式
}
