import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#4F46E5" }, // Indigo
    secondary: { main: "#F97316" }, // Orange
    background: { default: "#F4F6FF" },
  },
  shape: { borderRadius: 18 },
  typography: {
    fontFamily: "Inter, sans-serif",
  },
});

export default theme;