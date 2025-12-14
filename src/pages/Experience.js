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

export default function Experience() {
  const experience = [
    {
      title: "Frontend Developer Intern",
      company: "Tech Solutions Pvt Ltd",
      period: "June 2024 - August 2024",
      description:
        "Worked on React projects, created interactive UI components, and optimized website performance."
    },
    {
      title: "Freelance Web Developer",
      company: "Self-employed",
      period: "2023 - Present",
      description:
        "Built responsive websites and web applications using React, Chakra UI, and JavaScript for clients worldwide."
    }
  ];

  /* ---------- COLOR MODE SUPPORT ---------- */
  const pageBg = useColorModeValue(
    "linear(to-br, #F0F4FF, #E0E8FF)",
    "linear(to-br, #0A0F2C, #1B1F3A)"
  );
  const cardBg = useColorModeValue("rgba(255,255,255,0.05)", "rgba(0,0,0,0.05)");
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
      {/* Experience Content */}
      <VStack spacing={6} w="full" maxW="800px" mx="auto">
        <Heading
          color={textColor}
          mb={4}
          textAlign="center"
          bgGradient="linear(to-r, #00FFA3, #DC1FFF)"
          bgClip="text"
        >
          Experience
        </Heading>

        {experience.map((exp, idx) => (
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
              {exp.title}
            </Heading>
            <Text fontWeight="bold" color={descColor}>
              {exp.company}
            </Text>
            <Text color={descColor}>{exp.period}</Text>
            <Text mt={2} color={descColor}>
              {exp.description}
            </Text>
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
        boxShadow="0 0 20px rgba(0,255,255,0.2)"
        textAlign="center"
        borderTop={`1px solid ${borderColor}`}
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
