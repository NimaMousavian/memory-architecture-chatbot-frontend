import { Button, Stack, TextField } from "@mui/material";
import { useState } from "react";

interface Props {
  onSend: (message: string) => void;
}

export default function ChatInput({ onSend }: Readonly<Props>) {
  const [message, setMessage] = useState("");

  const submit = () => {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  };

  return (
    <Stack direction="row" spacing={2} sx={{ mt: 5 }}>
      <TextField
        fullWidth
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        sx={{ fontSize: "18px" }}
        slotProps={{
          input: { sx: { borderRadius: "15px", fontSize: "15px" } },
        }}
      />

      <Button
        variant="contained"
        onClick={submit}
        sx={{ borderRadius: "18px" }}
      >
        Send
      </Button>
    </Stack>
  );
}
