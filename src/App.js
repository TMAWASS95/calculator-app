import React from "react";
import {
  ThemeProvider,
  Container,
  Paper,
  Box,
  Typography,
} from "@mui/material";
import theme from "./theme/theme";
import Display from "./components/Display";
import ButtonPanel from "./components/ButtonPanel";
import { useCalculator } from "./hooks/useCalculator";
import "./App.css";

function App() {
  const calculator = useCalculator();

  return (
    <ThemeProvider theme={theme}>
      <div className="min-h-screen calculator-bg flex items-center justify-center p-4">
        <Container maxWidth="sm">
          <Box className="text-center mb-6">
            <Typography variant="h3" className="text-white font-bold mb-2">
              Calculator
            </Typography>
            <Typography variant="subtitle1" className="text-white opacity-90">
              Built with React.js & Material UI
            </Typography>
          </Box>

          <Paper
            elevation={24}
            className="p-6 rounded-3xl bg-gray-900"
            sx={{ backgroundColor: "#1a1a2e" }}
          >
            <Display value={calculator.display} />
            <ButtonPanel {...calculator} />
          </Paper>
        </Container>
      </div>
    </ThemeProvider>
  );
}

export default App;
