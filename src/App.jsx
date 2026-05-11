// import React from "react";
import { BrowserRouter } from "react-router-dom";
import GlobalStyle from "@styles/globalStyles";
import { ThemeProvider } from "styled-components";
import { colors } from "@styles/colors";
import Text from "@components/common/Text";
import "./App.css";
import AppRouter from "./router";

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={{ colors }}>
        <GlobalStyle />
        <AppRouter />
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
