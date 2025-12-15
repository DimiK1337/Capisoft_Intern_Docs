import React from "react";
import {
  Box,
  Flex,
  VStack,
  HStack,
  Text,
  Button,
  SimpleGrid,
  Image,
  Badge,
  Spacer,
} from "@chakra-ui/react";

import PrettyPageLayout from "../general_layout/PrettyPageLayout";

// fake data for now
const _generateDemoProducts = (n: number) => {
  const productObj = {
    //id: 1,
    title: "Product title goes here",
    url: "https://yourproducturlgoeshere1122.com",
    image:
      "https://images.pexels.com/photos/373548/pexels-photo-373548.jpeg?auto=compress&w=800",
  }

  return [
    ...Array(n).fill(0).map((_, idx) => ({...productObj, id: idx+1}) )
  ]
} 

const PRODUCTS = _generateDemoProducts(16)

const ReviewsPage: React.FC = () => {
  return (
    <PrettyPageLayout title="Reviews">
      <VStack align="stretch" gap={6}>
        {/* Product List + Grid/List toggle row */}
        <Flex align="center">
          <Text fontSize="lg" fontWeight="medium">
            Product List
          </Text>

          <Spacer />

          <HStack gap={3}>
            <Button
              borderRadius="full"
              bg="black"
              color="white"
              fontSize="sm"
              px={5}
              py={2}
              _hover={{ bg: "gray.800" }}
            >
              Grid View
            </Button>
            <Button
              borderRadius="full"
              variant="outline"
              borderColor="gray.300"
              bg="white"
              fontSize="sm"
              px={5}
              py={2}
              _hover={{ bg: "gray.100" }}
            >
              List View
            </Button>
          </HStack>
        </Flex>

        {/* Grid of product cards */}
        <SimpleGrid
          columns={{ base: 1, md: 2, lg: 3, xl: 4 }}
          gap={6}
        >
          {PRODUCTS.map((product) => (
            <Box
              key={product.id}
              bg="white"
              borderRadius="2xl"
              p={4}
              boxShadow="sm"
            >
              <VStack align="stretch" gap={3}>
                {/* Image + Status pill */}
                <Box
                  position="relative"
                  borderRadius="xl"
                  overflow="hidden"
                  bg="gray.100"
                >
                  <Badge
                    position="absolute"
                    top={3}
                    left={3}
                    borderRadius="full"
                    px={3}
                    py={1}
                    bg="whiteAlpha.900"
                    color="gray.700"
                    fontSize="xs"
                    fontWeight="medium"
                  >
                    Status
                  </Badge>

                  <Image
                    src={product.image}
                    alt={product.title}
                    w="100%"
                    h="220px"
                    objectFit="cover"
                  />
                </Box>

                {/* Title + URL */}
                <VStack align="flex-start" gap={1}>
                  <Text fontWeight="semibold">
                    {product.title}
                  </Text>
                  <Text fontSize="sm" color="gray.500">
                    {product.url}
                  </Text>
                </VStack>

                {/* Buttons */}
                <HStack gap={3} pt={1}>
                  <Button
                    flex="1"
                    borderRadius="full"
                    bg="purple.500"
                    color="white"
                    fontSize="sm"
                    _hover={{ bg: "purple.600" }}
                  >
                    View Details
                  </Button>
                  <Button
                    borderRadius="full"
                    bg="black"
                    color="white"
                    fontSize="sm"
                    px={4}
                    _hover={{ bg: "gray.800" }}
                  >
                    Source
                  </Button>
                </HStack>
              </VStack>
            </Box>
          ))}
        </SimpleGrid>
      </VStack>
    </PrettyPageLayout>
  );
};

export default ReviewsPage;
