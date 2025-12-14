// src/main.jsx (or index.js)
import React from "react";
import ReactDOM from "react-dom/client";
import { ChakraProvider, ColorModeScript } from "@chakra-ui/react";
import App from "./App";
import theme from "./theme"; // your custom theme

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    {/* ColorModeScript ensures Chakra remembers the last used color mode */}
    <ColorModeScript initialColorMode={theme.config.initialColorMode} />
    
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  </React.StrictMode>
);
