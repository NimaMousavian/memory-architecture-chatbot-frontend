import { Box } from "@mui/material";
import Header from "./components/layout/Header";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#dee9ff",
      }}
    >
      <Header />
      <AppRoutes />
    </Box>
  );
}

export default App;
