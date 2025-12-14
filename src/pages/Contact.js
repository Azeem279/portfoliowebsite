import { useState } from "react";
import {
  Box,
  Heading,
  VStack,
  Input,
  Textarea,
  Button,
  FormControl,
  FormLabel,
  useToast,
  HStack,
  IconButton,
  Link,
  Flex,
  Text,
  useColorModeValue
} from "@chakra-ui/react";
import emailjs from "@emailjs/browser";
import { FaLinkedin, FaGithub, FaInstagram, FaFacebook } from "react-icons/fa";

export default function Contact() {
  const toast = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const SERVICE_ID = "service_k6tdzry";
  const TEMPLATE_ID = "template_9wjvqrl";
  const PUBLIC_KEY = "FxRkNis-kRJwOmm8L";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          reply_to: formData.email
        },
        PUBLIC_KEY
      )
      .then(() => {
        toast({
          title: "Message sent successfully ✅",
          description: "Your message has been delivered to my Gmail.",
          status: "success",
          duration: 3000,
          isClosable: true
        });

        setFormData({
          name: "",
          email: "",
          message: ""
        });
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        toast({
          title: "Message failed ❌",
          description: error?.text || "EmailJS configuration error",
          status: "error",
          duration: 5000,
          isClosable: true
        });
      });
  };

  /* ---------- COLOR MODE SUPPORT ---------- */
  const pageBg = useColorModeValue(
    "linear(to-br, #F0F4FF, #E0E8FF)",
    "linear(to-br, #0A0F2C, #1B1F3A)"
  );
  const cardBg = useColorModeValue("whiteAlpha.900", "rgba(255,255,255,0.05)");
  const textColor = useColorModeValue("gray.900", "whiteAlpha.900");
  const descColor = useColorModeValue("gray.700", "whiteAlpha.800");
  const footerBg = useColorModeValue("rgba(255,255,255,0.06)", "rgba(0,0,0,0.6)");
  const borderColor = useColorModeValue("rgba(0,0,0,0.1)", "rgba(255,255,255,0.1)");
  const iconHover = "0 0 10px rgba(0,255,255,0.5)";

  return (
    <Flex
      direction="column"
      minH="100vh"
      bgGradient={pageBg}
      px={{ base: 6, md: 12 }}
      py={{ base: 6, md: 12 }}
    >
      {/* Contact Form */}
      <Box maxW="600px" mx="auto" w="full">
        <Heading mb={6} textAlign="center" color={textColor}>
          Contact Me
        </Heading>

        <VStack spacing={4} as="form" onSubmit={handleSubmit}>
          <FormControl isRequired>
            <FormLabel color={descColor}>Name</FormLabel>
            <Input
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              bg={cardBg}
              color={textColor}
              border="1px solid"
              borderColor={borderColor}
              _hover={{ borderColor: "cyan.300" }}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel color={descColor}>Email</FormLabel>
            <Input
              name="email"
              type="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              bg={cardBg}
              color={textColor}
              border="1px solid"
              borderColor={borderColor}
              _hover={{ borderColor: "cyan.300" }}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel color={descColor}>Message</FormLabel>
            <Textarea
              name="message"
              placeholder="Your message"
              value={formData.message}
              onChange={handleChange}
              bg={cardBg}
              color={textColor}
              border="1px solid"
              borderColor={borderColor}
              _hover={{ borderColor: "cyan.300" }}
            />
          </FormControl>

          <Button
            type="submit"
            colorScheme="cyan"
            width="full"
            _hover={{ transform: "scale(1.05)" }}
          >
            Send Message
          </Button>
        </VStack>
      </Box>

      {/* Footer */}
      <Box
        mt={12}
        py={6}
        px={{ base: 4, md: 12 }}
        w="full"
        bg={footerBg}
        boxShadow="0 0 20px rgba(0,255,255,0.2)"
        textAlign="center"
        borderTop={`1px solid ${borderColor}`}
      >
        <Text fontWeight="bold" mb={2} color={textColor}>
          Muhammad Azeem
        </Text>
        <Text color={descColor} mb={3} maxW="600px" mx="auto">
          I am a passionate frontend developer with a love for creating clean and interactive web applications. 
          I specialize in React, UI design, and building responsive user interfaces.
        </Text>
        <HStack justify="center" spacing={4} mb={2}>
          {[
            { icon: <FaGithub />, url: "https://github.com/Azeem279" },
            { icon: <FaInstagram />, url: "https://www.instagram.com/azeem._.70/" },
            { icon: <FaFacebook />, url: "https://www.facebook.com/profile.php?id=100007872663222" },
            { icon: <FaLinkedin />, url: "https://www.linkedin.com/in/muhammad-azeem-3a890a177/" },
          ].map((social, idx) => (
            <Link key={idx} href={social.url} isExternal>
              <IconButton
                icon={social.icon}
                aria-label="social"
                variant="ghost"
                color={textColor}
                size="lg"
                _hover={{
                  filter: "brightness(1.5)",
                  transform: "scale(1.2)",
                  boxShadow: iconHover
                }}
              />
            </Link>
          ))}
        </HStack>
        <Text fontSize="sm" color={descColor}>
          © 2025 Muhammad Azeem
        </Text>
      </Box>
    </Flex>
  );
}
