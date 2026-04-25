import React from "react";
import { Box, Heading, Text, VStack } from "@chakra-ui/react";

const SevaPage = () => {
  return (
    <Box p={8} maxW="600px" mx="auto">
      <VStack spacing={4} align="start">
        <Heading size="lg" color="orange.500">
          🙏 Seva
        </Heading>
        <Text color="gray.600" fontSize="md">
          Welcome to the Seva section. This area is dedicated to service and devotional activities.
        </Text>
      </VStack>
    </Box>
  );
};

export default SevaPage;
