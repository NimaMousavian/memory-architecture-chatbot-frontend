import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import ChatInput from "../components/chat/ChatInput";
import { sendMessage, getMessages } from "../api/chatApi";
import ChatMessage from "../components/chat/ChatMessage";
import { useEffect, useState } from "react";
import { searchMemories } from "../api/memoryApi";

export default function ChatPage() {
  const [chatMessages, setChatMessages] = useState<
    { id: number; isUser: boolean; messageText: string }[]
  >([]);

  const [searchText, setSearchText] = useState<string>("");
  const [longTermMemories, setLongTermMemories] = useState<
    {
      content: string;
      similarity: number;
    }[]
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

  const getLongTermMemory = async () => {
    const response = await searchMemories({
      conversationId: "demo-1",
      query: searchText,
      limit: 5,
    });

    const memories: {
      content: string;
      similarity: number;
    }[] = response.memories.map((memory) => ({
      content: memory.content,
      similarity: memory.similarity,
    }));

    setLongTermMemories(memories);
  };

  // const getAllMessages = async () => {
  //   const response = await getMessages();
  //   const messages: { id: number; isUser: boolean; messageText: string }[] =
  //     response.messages.map((message, index) => ({
  //       id: index,
  //       isUser: message.role === "user" ? true : false,
  //       messageText: message.content,
  //     }));

  //   setChatMessages(messages);
  // };

  // useEffect(() => {
  //   getAllMessages();
  // }, []);

  return (
    <Container
      maxWidth="lg"
      sx={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 7,
      }}
    >
      <Paper sx={{ p: 3, mt: 4, borderRadius: "15px", minWidth: "300px" }}>
        <Box>
          <Typography variant="h5" sx={{ mb: 3 }}>
            search
          </Typography>
          <hr />
          <TextField
            fullWidth
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            sx={{ fontSize: "18px", mt: 2 }}
            slotProps={{
              input: { sx: { borderRadius: "15px", fontSize: "15px" } },
            }}
            label="serach long term memory"
          />
          <Button
            variant="contained"
            onClick={getLongTermMemory}
            sx={{ borderRadius: "18px", mt: 2 }}
          >
            Search
          </Button>
          <hr style={{ marginTop: "10px" }} />
          {longTermMemories.map((memory, index) => (
            <Paper
              key={index + 1}
              sx={{
                p: 2,
                mt: 3,
                borderRadius: "15px",

                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Typography>{memory.content}</Typography>
              <span>
                similarity:{" "}
                <span style={{ fontWeight: "bold" }}>{memory.similarity}</span>
              </span>
            </Paper>
          ))}
        </Box>
      </Paper>
      <Paper
        sx={{
          p: 3,
          mt: 4,
          borderRadius: "15px",
          minHeight: "600px",
          minWidth: "700px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Chat
          </Typography>
          <hr />
        </Box>

        <Box
          sx={{
            overflow: "auto",
            mb: 2,
          }}
        >
          {chatMessages.map((message) => (
            <ChatMessage
              key={message.id}
              isUser={message.isUser}
              text={message.messageText}
            ></ChatMessage>
          ))}

          <ChatInput onSend={send} />
        </Box>
      </Paper>
    </Container>
  );
}
