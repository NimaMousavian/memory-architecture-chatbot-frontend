import { api } from "./axios";
import { type MemorySearchRequest } from "../types/memory";
import type { RecalledMemory } from "../types/chat";

export const searchMemories = async (payload: MemorySearchRequest) => {
  const { data } = await api.post<{ memories: RecalledMemory[] }>(
    "/memories/search",
    payload,
  );

  return data;
};
