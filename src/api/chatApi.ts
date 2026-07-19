import { api } from "./axios";
import {
  type ChatRequest,
  type ChatResponse,
  type MessageContext,
} from "../types/chat";

export const sendMessage = async (
  payload: ChatRequest,
): Promise<ChatResponse> => {
  const { data } = await api.post("/chat", payload);
  return data;
};

export const getMessages = async (): Promise<{
  messages: MessageContext[];
}> => {
  const { data } = await api.get<{ messages: MessageContext[] }>(
    "/conversations/demo-1/messages",
  );
  return data;
};
