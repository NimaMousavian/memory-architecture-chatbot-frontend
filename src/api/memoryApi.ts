import { api } from "./axios";
import { type MemorySearchRequest } from "../types/memory";

export const searchMemories = async (payload: MemorySearchRequest) => {
  const { data } = await api.post("/memories/search", payload);

  return data;
};
