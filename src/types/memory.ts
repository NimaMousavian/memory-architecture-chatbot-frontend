export interface MemorySearchRequest {
  conversationId: string;
  query: string;
  limit: number;
}

export interface Memory {
  id: string;
  content: string;
  similarity: number;
}