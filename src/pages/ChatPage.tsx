import { Box, Container, Paper, Typography } from "@mui/material";

import ChatInput from "../components/chat/ChatInput";
import { sendMessage } from "../api/chatApi";
import ChatMessage from "../components/chat/ChatMessage";
import { useState } from "react";

export default function ChatPage() {
  const [chatMessages, setChatMessages] = useState<
    { id: number; isUser: boolean; messageText: string }[]
  >([]);

  const send = async (message: string) => {
    console.log(message);
    setChatMessages((prev) => [
      ...prev,
      { id: prev.length + 1, isUser: true, messageText: message },
    ]);
    const response = await sendMessage({
      conversationId: "demo-1",
      message: message,
    });
    console.log(response);
    setChatMessages((prev) => [
      ...prev,
      { id: prev.length + 1, isUser: false, messageText: response.reply },
    ]);
  };

  return (
    <Container maxWidth="md">
      <Paper sx={{ p: 3, mt: 4, borderRadius: "15px" }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          Chat
        </Typography>
        <hr />

        <Box
          sx={{
            overflow: "auto",
            mb: 2,
          }}
        />
        {chatMessages.map((message) => (
          <ChatMessage
            key={message.id}
            isUser={message.isUser}
            text={message.messageText}
          ></ChatMessage>
        ))}

        <ChatInput onSend={send} />
      </Paper>
    </Container>
  );
}
