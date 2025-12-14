import { Box, Heading, Text, VStack } from "@chakra-ui/react";

export default function Card({ title, subtitle, period, children }) {
  return (
    <Box
      bg="white"
      p={6}
      borderRadius="xl"
      boxShadow="lg"
      mb={6}
      w="full"
      transition="all 0.3s"
      _hover={{ transform: "translateY(-5px)", boxShadow: "2xl" }}
    >
      <VStack align="start" spacing={2}>
        <Heading size="md" color="brand.500">{title}</Heading>
        <Text fontSize="sm" color="gray.500">{period}</Text>
        <Text fontSize="md" color="gray.700">{subtitle}</Text>
        {children}
      </VStack>
    </Box>
  );
}
