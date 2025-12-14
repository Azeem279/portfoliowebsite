import { Box, Heading, Text, Button, VStack, HStack, Image, IconButton, Link } from "@chakra-ui/react";
import { FaLinkedin, FaGithub, FaInstagram, FaFacebook } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import profilePic from "../assets/profile.jpg"; // Your profile image

export default function Hero() {
  const navigate = useNavigate();

  return (
    <Box
      bg="gray.50"
      py={16}
      px={8}
      display="flex"
      justifyContent="center"
    >
      <HStack
        spacing={12}
        align="center"
        maxW="1100px"
        w="full"
        flexDirection={{ base: "column", md: "row" }}
      >
        {/* Text Section */}
        <VStack align="start" spacing={4}>
          <Heading size="2xl" color="brand.500">
            Hi, I’m Muhammad Azeem
          </Heading>
          <Text fontSize="xl" color="gray.700">
            Frontend Developer | React Enthusiast | UI Designer
          </Text>

          {/* Buttons: Hire Me, My Work, Projects */}
          <HStack spacing={4}>
            <Button
              colorScheme="brand"
              bg="brand.500"
              color="white"
              _hover={{ bg: "brand.600", transform: "scale(1.05)" }}
              onClick={() => navigate("/contact")}
            >
              Hire Me
            </Button>
            <Button
              variant="outline"
              colorScheme="brand"
              _hover={{ bg: "brand.50" }}
              onClick={() => navigate("/projects")}
            >
              My Work
            </Button>
            <Button
              colorScheme="green"
              bg="green.500"
              color="white"
              _hover={{ bg: "green.600", transform: "scale(1.05)" }}
              onClick={() => navigate("/projects")}
            >
              Projects
            </Button>
          </HStack>

          {/* Social Icons */}
          <HStack spacing={3} mt={2}>
            <Link href="https://www.linkedin.com/in/muhammad-azeem-3a890a177/" isExternal>
              <IconButton
                icon={<FaLinkedin />}
                aria-label="LinkedIn"
                colorScheme="blue"
                variant="ghost"
                size="lg"
                _hover={{ bg: "blue.50", transform: "scale(1.1)" }}
              />
            </Link>
            <Link href="https://github.com/Azeem279" isExternal>
              <IconButton
                icon={<FaGithub />}
                aria-label="GitHub"
                colorScheme="gray"
                variant="ghost"
                size="lg"
                _hover={{ bg: "gray.200", transform: "scale(1.1)" }}
              />
            </Link>
            <Link href="https://www.instagram.com/azeem._.70/" isExternal>
              <IconButton
                icon={<FaInstagram />}
                aria-label="Instagram"
                colorScheme="pink"
                variant="ghost"
                size="lg"
                _hover={{ bg: "pink.50", transform: "scale(1.1)" }}
              />
            </Link>
            <Link href="https://www.facebook.com/profile.php?id=100007872663222" isExternal>
              <IconButton
                icon={<FaFacebook />}
                aria-label="Facebook"
                colorScheme="facebook"
                variant="ghost"
                size="lg"
                _hover={{ bg: "blue.50", transform: "scale(1.1)" }}
              />
            </Link>
          </HStack>
        </VStack>

        {/* Image Section */}
        <Box>
          <Image
            src={profilePic}
            alt="Profile"
            borderRadius="xl"
            boxShadow="lg"
            maxW="260px"
          />
        </Box>
      </HStack>
    </Box>
  );
}
