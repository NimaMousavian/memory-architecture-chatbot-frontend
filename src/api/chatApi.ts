import { api } from "./axios";
import { type ChatRequest, type ChatResponse } from "../types/chat";

export const sendMessage = async (
  payload: ChatRequest,
): Promise<ChatResponse> => {
  const { data } = await api.post("/chat", payload);
  return data;
};
