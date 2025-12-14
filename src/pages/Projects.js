import { Box, Heading, SimpleGrid, Image, Text, VStack, Button, Link, HStack, Flex, useColorModeValue } from "@chakra-ui/react";
import { motion } from "framer-motion";
import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";

const MotionBox = motion(Box);

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      subtitle: "React + Chakra UI",
      period: "2025",
      description: "My personal portfolio website showcasing my work and skills.",
      image: project1,
      github: "https://github.com/Azeem279",
      live: "#"
    },
    {
      title: "E-commerce UI",
      subtitle: "React + Tailwind UI",
      period: "2025",
      description: "A responsive e-commerce website UI design.",
      image: project2,
      github: "#",
      live: "#"
    },
    {
      title: "Task Manager App",
      subtitle: "React + Redux",
      period: "2025",
      description: "A task management application with CRUD features.",
      image: project3,
      github: "#",
      live: "#"
    }
  ];

  /* ---------- COLOR MODE SUPPORT ---------- */
  const pageBg = useColorModeValue(
    "linear(to-br, #F0F4FF, #E0E8FF)",
    "linear(to-br, #0A0F2C, #1B1F3A)"
  );
  const cardBg = useColorModeValue("whiteAlpha.900", "rgba(255,255,255,0.05)");
  const textColor = useColorModeValue("gray.900", "whiteAlpha.900");
  const subtitleColor = useColorModeValue("gray.600", "whiteAlpha.700");
  const descColor = useColorModeValue("gray.700", "whiteAlpha.600");

  return (
    <Flex direction="column" minH="100vh" bgGradient={pageBg} px={{ base: 6, md: 12 }} py={{ base: 6, md: 12 }}>
      {/* Projects Section */}
      <Box maxW="1100px" mx="auto" w="full">
        <Heading mb={8} textAlign="center" color={textColor}>My Projects</Heading>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
          {projects.map((project, idx) => (
            <MotionBox
              key={idx}
              bg={cardBg}
              borderRadius="xl"
              boxShadow="2xl"
              overflow="hidden"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <Image src={project.image} alt={project.title} objectFit="cover" w="100%" h="200px" />
              <VStack align="start" spacing={2} p={6}>
                <Heading size="md" color={textColor}>{project.title}</Heading>
                <Text fontSize="sm" color={subtitleColor}>{project.period}</Text>
                <Text fontSize="md" color={subtitleColor}>{project.subtitle}</Text>
                <Text fontSize="sm" color={descColor}>{project.description}</Text>
                <HStack spacing={3} pt={2}>
                  <Link href={project.github} isExternal>
                    <Button size="sm" colorScheme="cyan">GitHub</Button>
                  </Link>
                  <Link href={project.live} isExternal>
                    <Button size="sm" colorScheme="green">Live Demo</Button>
                  </Link>
                </HStack>
              </VStack>
            </MotionBox>
          ))}
        </SimpleGrid>
      </Box>
    </Flex>
  );
}
