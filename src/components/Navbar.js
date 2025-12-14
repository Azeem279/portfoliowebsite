import { Box, Flex, Link, HStack, IconButton, useColorMode } from "@chakra-ui/react";
import { NavLink } from "react-router-dom";
import { FaSun, FaMoon } from "react-icons/fa";

export default function Navbar() {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box
      bg={colorMode === "light" ? "whiteAlpha.900" : "rgba(10,15,44,0.9)"}
      color={colorMode === "light" ? "gray.900" : "whiteAlpha.900"}
      backdropFilter="blur(10px)"
      px={{ base: 6, md: 8 }}
      py={4}
      position="sticky"
      top="0"
      zIndex="100"
      boxShadow={colorMode === "light" ? "0 0 10px rgba(0,0,0,0.1)" : "0 0 20px rgba(0,255,255,0.2)"}
      borderBottom={colorMode === "light" ? "1px solid rgba(0,0,0,0.05)" : "1px solid rgba(0,255,255,0.1)"}
    >
      <Flex justify="space-between" align="center" maxW="1200px" mx="auto">
        <Box fontWeight="bold" fontSize="xl">
          Muhammad Azeem
        </Box>
        <HStack spacing={{ base: 6, md: 8 }}>
          {["Home", "Education", "Experience", "Contact"].map((nav) => (
            <Link
              as={NavLink}
              key={nav}
              to={nav === "Home" ? "/" : `/${nav.toLowerCase()}`}
              px={3}
              py={2}
              borderRadius="md"
              fontWeight="medium"
              _hover={{
                bg: colorMode === "light" ? "gray.100" : "rgba(0,255,255,0.1)",
                boxShadow: colorMode === "light" ? "0 0 5px rgba(0,0,0,0.1)" : "0 0 10px rgba(0,255,255,0.3)",
                transform: "scale(1.05)",
                transition: "all 0.2s ease-in-out",
              }}
              _activeLink={{
                bg: colorMode === "light" ? "gray.200" : "rgba(0,255,255,0.2)",
                boxShadow: colorMode === "light" ? "0 0 8px rgba(0,0,0,0.1)" : "0 0 15px rgba(0,255,255,0.4)",
                fontWeight: "semibold",
              }}
            >
              {nav}
            </Link>
          ))}

          {/* Dark/Light Mode Toggle Button */}
          <IconButton
            aria-label="Toggle Dark/Light Mode"
            icon={colorMode === "light" ? <FaMoon /> : <FaSun />}
            onClick={toggleColorMode}
            size="md"
            borderRadius="full"
            bg={colorMode === "light" ? "gray.100" : "rgba(0,255,255,0.1)"}
            color={colorMode === "light" ? "gray.900" : "whiteAlpha.900"}
            _hover={{
              transform: "scale(1.1)",
              boxShadow: colorMode === "light" ? "0 0 8px rgba(0,0,0,0.2)" : "0 0 15px rgba(0,255,255,0.5)",
              transition: "all 0.2s ease-in-out",
            }}
          />
        </HStack>
      </Flex>
    </Box>
  );
}
