export interface ChatRequest {
  conversationId: string;
  message: string;
}

export interface MessageContext {
  id: string;
  conversationId: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface RecalledMemory {
  id: string;
  conversationId: string;
  content: string;
  similarity: number;
  createdAt: string;
  expiresAt: string;
}

export interface ChatResponse {
  conversationId: string;
  reply: string;
  context: MessageContext[];
  recalledMemory: RecalledMemory[];
}
