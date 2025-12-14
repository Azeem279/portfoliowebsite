import {
  Box,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Image,
  IconButton,
  Link,
  Wrap,
  WrapItem,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  useColorModeValue
} from "@chakra-ui/react";
import { FaLinkedin, FaGithub, FaInstagram, FaFacebook } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import profilePic from "../assets/profile.jpg";

const MotionVStack = motion(VStack);

export default function Home() {
  const navigate = useNavigate();

  /* ---------- COLOR SCHEME WITH LIGHT/DARK MODE SUPPORT ---------- */
  const pageBg = useColorModeValue("linear(to-br, #F0F4FF, #E0E8FF)", "linear(to-br, #0A0F2C, #1B1F3A)");
  const textColor = useColorModeValue("gray.900", "whiteAlpha.900");
  const skillBg = useColorModeValue("gray.200", "gray.700");
  const skillHover = useColorModeValue("teal.400", "teal.300");
  const statBg = useColorModeValue("rgba(0,0,0,0.05)", "rgba(255,255,255,0.06)");
  const buttonGradient1 = "linear(to-r, #00FFA3, #DC1FFF)";
  const buttonGradient2 = "linear(to-r, #2EE6D6, #4A7CFF)";
  const buttonGradient3 = "linear(to-r, #6BDEFF, #FF6BFF)";

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Chakra UI",
    "Git & GitHub",
    "Responsive Design",
    "TypeScript",
    "Redux",
    "Node.js"
  ];

  const stats = [
    { label: "Projects Completed", value: 32 },
    { label: "Articles Written", value: 14 },
    { label: "Traded Sessions", value: 68 }
  ];

  return (
    <Box
      minH="100vh"
      bgGradient={pageBg}
      display="flex"
      alignItems="center"
      justifyContent="center"
      px={{ base: 4, md: 12 }}
      position="relative"
      overflow="hidden"
    >
      {/* Subtle top glow */}
      <Box
        position="absolute"
        top="-140px"
        left="50%"
        transform="translateX(-50%)"
        w="260px"
        h="260px"
        bgGradient={useColorModeValue(
          "radial(circle, rgba(0,150,255,0.15), transparent 70%)",
          "radial(circle, rgba(0,255,255,0.18), transparent 70%)"
        )}
        filter="blur(100px)"
        zIndex={0}
      />

      <MotionVStack
        spacing={6}
        maxW="900px"
        w="full"
        textAlign="center"
        zIndex={1}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        {/* PROFILE IMAGE */}
        <Box position="relative" w="150px" h="150px">
          <Box
            position="absolute"
            inset="-14px"
            borderRadius="full"
            border={`2px solid ${useColorModeValue("rgba(0,0,0,0.15)", "rgba(0,255,255,0.35)")}`}
          />
          <Box
            position="absolute"
            inset="-6px"
            borderRadius="full"
            border={`2px solid ${useColorModeValue("rgba(170,120,255,0.4)", "rgba(170,120,255,0.6)")}`}
          />
          <Box
            position="absolute"
            inset="-24px"
            borderRadius="full"
            bg="radial-gradient(circle, rgba(0,200,255,0.25), transparent 70%)"
            filter="blur(30px)"
          />
          <Box
            borderRadius="full"
            overflow="hidden"
            w="150px"
            h="150px"
            position="relative"
            zIndex={2}
          >
            <Image src={profilePic} alt="Profile" objectFit="cover" w="100%" h="100%" />
          </Box>
        </Box>

        {/* NAME */}
        <Heading size="xl" bgGradient="linear(to-r, #00FFA3, #DC1FFF)" bgClip="text">
          Hi, I’m Muhammad Azeem
        </Heading>

        {/* DESCRIPTION */}
        <Text color={textColor} fontSize="md" lineHeight="tall">
          I am a passionate frontend developer focused on creating clean, interactive, and responsive web applications.  
          I specialize in React, UI design, and modern frontend technologies.
        </Text>

        {/* BUTTONS */}
        <HStack spacing={4} justify="center" wrap="wrap">
          <Button
            bgGradient={buttonGradient1}
            color={useColorModeValue("gray.900", "gray.900")}
            _hover={{ transform: "scale(1.05)", boxShadow: "0 0 20px rgba(0,255,160,0.6)" }}
            onClick={() => navigate("/contact")}
          >
            Hire Me
          </Button>

          <Button
            bgGradient={buttonGradient2}
            color={useColorModeValue("gray.900", "gray.900")}
            _hover={{ transform: "scale(1.05)", boxShadow: "0 0 20px rgba(46,230,214,0.6)" }}
            onClick={() => navigate("/projects")}
          >
            My Work
          </Button>

          <Button
            bgGradient={buttonGradient3}
            color={useColorModeValue("gray.900", "gray.900")}
            _hover={{ transform: "scale(1.05)", boxShadow: "0 0 20px rgba(180,120,255,0.6)" }}
            onClick={() => navigate("/projects")}
          >
            Projects
          </Button>
        </HStack>

        {/* KEY SKILLS */}
        <Box pt={6} w="full">
          <Heading size="md" mb={3} color={textColor}>
            Key Skills
          </Heading>
          <Wrap justify="center" spacing={3}>
            {skills.map((skill, i) => (
              <WrapItem key={i}>
                <Button
                  size="sm"
                  bg={skillBg}
                  color={textColor}
                  _hover={{ bg: skillHover, transform: "scale(1.05)" }}
                >
                  {skill}
                </Button>
              </WrapItem>
            ))}
          </Wrap>
        </Box>

        {/* STATS */}
        <Box pt={6} w="full">
          <Heading size="md" mb={3} color={textColor}>
            My Stats
          </Heading>
          <SimpleGrid columns={3} spacing={4}>
            {stats.map((stat, i) => (
              <Stat key={i} bg={statBg} p={4} borderRadius="md">
                <StatLabel color={textColor}>{stat.label}</StatLabel>
                <StatNumber color={textColor}>{stat.value}</StatNumber>
              </Stat>
            ))}
          </SimpleGrid>
        </Box>

        {/* SOCIAL ICONS */}
        <HStack spacing={4} pt={4}>
          <Link href="https://www.linkedin.com/" isExternal>
            <IconButton icon={<FaLinkedin />} aria-label="LinkedIn" bg="#0A66C2" color="white" />
          </Link>
          <Link href="https://github.com/" isExternal>
            <IconButton icon={<FaGithub />} aria-label="GitHub" bg="#333" color="white" />
          </Link>
          <Link href="https://www.instagram.com/" isExternal>
            <IconButton
              icon={<FaInstagram />}
              aria-label="Instagram"
              bgGradient="linear(to-br, #feda75, #d62976, #962fbf, #4f5bd5)"
              color="white"
            />
          </Link>
          <Link href="https://www.facebook.com/" isExternal>
            <IconButton icon={<FaFacebook />} aria-label="Facebook" bg="#1877F2" color="white" />
          </Link>
        </HStack>
      </MotionVStack>
    </Box>
  );
}
