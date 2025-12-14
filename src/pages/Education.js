import {
  Box,
  Heading,
  VStack,
  Text,
  HStack,
  IconButton,
  Link,
  Flex,
  useColorModeValue
} from "@chakra-ui/react";
import { FaLinkedin, FaGithub, FaInstagram, FaFacebook } from "react-icons/fa";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

export default function Education() {
  const education = [
    {
      institution: "NFC-IET",
      degree: "Bachelors in Computer Science",
      period: "2023 - 2027",
      description:
        "Pursuing Bachelor's in Computer Science with focus on web development, UI design, and modern frontend technologies.",
      course: "Amazon Full Stack Development Course"
    },
    {
      institution: "KIPS College Multan",
      degree: "Intermediate",
      period: "2021 - 2023",
      description:
        "Completed Intermediate with strong foundation in computer science, mathematics, and logical reasoning."
    }
  ];

  /* ---------- COLOR MODE SUPPORT ---------- */
  const cardBg = useColorModeValue("rgba(0,0,0,0.05)", "rgba(255,255,255,0.05)");
  const pageBg = useColorModeValue(
    "linear(to-br, #F0F4FF, #E0E8FF)",
    "linear(to-br, #0A0F2C, #1B1F3A)"
  );
  const textColor = useColorModeValue("gray.900", "whiteAlpha.900");
  const descColor = useColorModeValue("gray.700", "whiteAlpha.800");
  const footerBg = useColorModeValue("rgba(255,255,255,0.06)", "rgba(0,0,0,0.6)");
  const iconHover = "0 0 10px rgba(0,255,255,0.5)";

  return (
    <Flex
      direction="column"
      minH="100vh"
      bgGradient={pageBg}
      px={{ base: 6, md: 12 }}
      py={{ base: 6, md: 12 }}
    >
      {/* Education Content */}
      <VStack spacing={6} w="full" maxW="800px" mx="auto">
        <Heading
          color={textColor}
          mb={4}
          textAlign="center"
          bgGradient="linear(to-r, #00FFA3, #DC1FFF)"
          bgClip="text"
        >
          Education
        </Heading>

        {education.map((edu, idx) => (
          <MotionBox
            key={idx}
            p={6}
            borderRadius="xl"
            w="full"
            bg={cardBg}
            boxShadow="0 0 20px rgba(0,255,255,0.1)" // soft glow
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            _hover={{
              boxShadow: "0 0 30px rgba(0,255,255,0.3)",
              transform: "scale(1.02)",
              transition: "all 0.3s ease-in-out"
            }}
          >
            <Heading size="md" color={textColor}>
              {edu.degree}
            </Heading>
            <Text fontWeight="bold" color={descColor}>
              {edu.institution}
            </Text>
            <Text color={descColor}>{edu.period}</Text>
            <Text mt={2} color={descColor}>
              {edu.description}
            </Text>
            {edu.course && (
              <Text mt={1} fontStyle="italic" color="teal.300">
                Course: {edu.course}
              </Text>
            )}
          </MotionBox>
        ))}
      </VStack>

      {/* Footer */}
      <Box
        mt={12}
        py={6}
        px={{ base: 4, md: 12 }}
        w="full"
        bg={footerBg}
        boxShadow="0 0 20px rgba(0,255,255,0.2)" // subtle glow
        textAlign="center"
        borderTop={`1px solid ${useColorModeValue("rgba(0,0,0,0.1)", "rgba(255,255,255,0.1)")}`}
      >
        <Text fontWeight="bold" mb={2} color={textColor}>
          Muhammad Azeem
        </Text>
        <Text color={descColor} mb={3}>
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
