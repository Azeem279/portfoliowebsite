import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  config: {
    initialColorMode: "dark",   // default
    useSystemColorMode: false
  },
  styles: {
    global: (props) => ({
      body: {
        bg: props.colorMode === "dark"
          ? "linear-gradient(135deg, #0A0F2C, #1B1F3A)"
          : "gray.50",
        color: props.colorMode === "dark"
          ? "whiteAlpha.900"
          : "gray.800"
      }
    })
  }
});

export default theme;
