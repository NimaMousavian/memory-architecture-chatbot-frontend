import { Box, colors, Paper, Typography } from "@mui/material";

interface Props {
  text: string;
  isUser: boolean;
}

export default function ChatMessage({ text, isUser }: Props) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        mb: 1,
      }}
    >
      <Paper
        sx={{
          p: 2,
          maxWidth: 500,
          borderRadius: "18px",
          backgroundColor: isUser ? colors.blue[100] : colors.blueGrey[100],
        }}
      >
        <Typography>{text}</Typography>
      </Paper>
    </Box>
  );
}
