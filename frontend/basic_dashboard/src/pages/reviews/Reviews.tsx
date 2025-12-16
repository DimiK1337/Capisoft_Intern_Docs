import React, { useState } from "react";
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

// ---------------- Types & demo data ----------------

type ReviewStatus = "removed" | "reminder";

interface Product {
  id: number;
  title: string;
  url: string;
  image: string;
  status: ReviewStatus;
}

const _generateDemoProducts = (n: number): Product[] => {
  const base: Omit<Product, "id" | "status"> = {
    title: "Product title goes here",
    url: "https://yourproducturlgoeshere1122.com",
    image:
      "https://images.pexels.com/photos/373548/pexels-photo-373548.jpeg?auto=compress&w=800",
  };

  return Array.from({ length: n }, (_, idx) => ({
    ...base,
    id: idx + 1,
    status: idx === 2 ? "reminder" : "removed", // just to vary colors a bit
  }));
};

const PRODUCTS: Product[] = _generateDemoProducts(8);

// ---------------- Header (Product List + toggle) ----------------

type ViewMode = "grid" | "list";

interface ReviewsHeaderProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

interface ToggleViewButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const ToggleViewButton: React.FC<ToggleViewButtonProps> = ({
  label,
  isActive,
  onClick,
}) => {
  return (
    <Button
      borderRadius="full"
      bg={isActive ? "black" : "white"}
      color={isActive ? "white" : "gray.800"}
      fontSize="sm"
      px={5}
      py={2}
      variant={isActive ? "solid" : "outline"}
      borderColor={isActive ? "black" : "gray.300"}
      _hover={{ bg: isActive ? "gray.800" : "gray.100" }}
      onClick={onClick}
    >
      {label}
    </Button>
  );
};

const ReviewsHeader: React.FC<ReviewsHeaderProps> = ({
  mode,
  onChange,
}) => {
  return (
    <Flex align="center">
      <Text fontSize="lg" fontWeight="medium">
        Product List
      </Text>

      <Spacer />

      <HStack gap={3}>
        <ToggleViewButton
          label="Grid View"
          isActive={mode === "grid"}
          onClick={() => onChange("grid")}
        />
        <ToggleViewButton
          label="List View"
          isActive={mode === "list"}
          onClick={() => onChange("list")}
        />
      </HStack>
    </Flex>
  );
};

// ---------------- Grid view ----------------

interface ReviewsGridViewProps {
  products: Product[];
}

const ReviewsGridView: React.FC<ReviewsGridViewProps> = ({
  products,
}) => {
  return (
    <SimpleGrid
      columns={{ base: 1, md: 2, lg: 3, xl: 4 }}
      gap={6}
    >
      {products.map((product) => (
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
              <Text fontWeight="semibold">{product.title}</Text>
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
  );
};

// ---------------- List view ----------------

interface ReviewsListViewProps {
  products: Product[];
}

const ReviewsListView: React.FC<ReviewsListViewProps> = ({
  products,
}) => {
  return (
    <VStack align="stretch" gap={4}>
      {products.map((product) => {
        const isRemoved = product.status === "removed";

        return (
          <Flex
            key={product.id}
            align="center"
            bg="white"
            borderRadius="2xl"
            px={5}
            py={4}
            boxShadow="sm"
          >
            {/* Left: image + text */}
            <HStack gap={4}>
              <Box
                w="72px"
                h="72px"
                borderRadius="xl"
                overflow="hidden"
                bg="gray.100"
              >
                <Image
                  src={product.image}
                  alt={product.title}
                  w="100%"
                  h="100%"
                  objectFit="cover"
                />
              </Box>

              <VStack align="flex-start" gap={1}>
                <Text fontWeight="semibold">
                  {product.title}
                </Text>
                <Text fontSize="sm" color="gray.500">
                  {product.url}
                </Text>
              </VStack>
            </HStack>

            <Spacer />

            {/* Status pill */}
            <Badge
              borderRadius="full"
              px={4}
              py={1}
              fontSize="xs"
              fontWeight="medium"
              bg={isRemoved ? "green.50" : "orange.50"}
              color={isRemoved ? "green.500" : "orange.400"}
            >
              {isRemoved ? "Removed" : "Reminder Sent"}
            </Badge>

            {/* Right: buttons */}
            <HStack gap={3} ml={6}>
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
              <Button
                borderRadius="full"
                bg="purple.500"
                color="white"
                fontSize="sm"
                px={5}
                _hover={{ bg: "purple.600" }}
              >
                View Details
              </Button>
            </HStack>
          </Flex>
        );
      })}
    </VStack>
  );
};

// ---------------- Parent page ----------------

const ReviewsPage: React.FC = () => {
  const [mode, setMode] = useState<ViewMode>("grid");

  return (
    <PrettyPageLayout title="Reviews">
      <VStack align="stretch" gap={6}>
        <ReviewsHeader mode={mode} onChange={setMode} />

        {mode === "grid" ? (
          <ReviewsGridView products={PRODUCTS} />
        ) : (
          <ReviewsListView products={PRODUCTS} />
        )}
      </VStack>
    </PrettyPageLayout>
  );
};

export default ReviewsPage;
