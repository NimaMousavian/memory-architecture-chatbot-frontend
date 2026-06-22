import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Header() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6">Memory Architecture Demo</Typography>
      </Toolbar>
    </AppBar>
  );
}
