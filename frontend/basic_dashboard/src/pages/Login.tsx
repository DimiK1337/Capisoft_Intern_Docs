import React, { type FormEvent } from "react";
import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  Text,
  VStack,
  Field,
} from "@chakra-ui/react";
import { useAuth } from "../contexts/AuthContext";

const Login: React.FC = () => {
  const { login } = useAuth();

  // note: HTMLDivElement is fine here because VStack renders as a div by default
  const onSubmit = (e: FormEvent<HTMLDivElement>) => {
    e.preventDefault();
    login();
  };

  return (
    <Flex
      minH="100vh"
      bg="gray.100"
      align="center"
      justify="center"
      px={4}
    >
      <Box
        bg="white"
        borderRadius="3xl"
        px={10}
        py={8}
        boxShadow="xl"
        w={{ base: "100%", sm: "420px" }}
      >
        <VStack align="stretch" gap={6}>
          {/* Logo */}
          <Text
            className="urbanist-logo"
            fontSize="2xl"
            fontWeight="bold"
            color="purple.500"
          >
            LOGO
          </Text>

          {/* Heading */}
          <Box>
            <Heading size="lg" mb={1}>
              Welcome back
            </Heading>
            <Text fontSize="sm" color="gray.600">
              Sign in to your dashboard
            </Text>
          </Box>

          {/* Form */}
          <VStack
            as="form"
            onSubmit={onSubmit}
            align="stretch"
            gap={4}
          >
            <Field.Root id="email">
              <Field.Label>Email</Field.Label>
              <Input
                type="email"
                placeholder="you@example.com"
                required
                variant="outline"
                borderRadius="full"
              />
            </Field.Root>

            <Field.Root id="password">
              <Field.Label>Password</Field.Label>
              <Input
                type="password"
                placeholder="••••••••"
                required
                variant="outline"
                borderRadius="full"
              />
              <Field.HelperText>
                Use any password for now 🙂
              </Field.HelperText>
            </Field.Root>

            <Button
              type="submit"
              mt={2}
              borderRadius="full"
              bg="purple.500"
              color="white"
              fontWeight="semibold"
              _hover={{ bg: "purple.600" }}
            >
              Sign in
            </Button>

            <Button
              type="button"
              variant="ghost"
              borderRadius="full"
              fontSize="sm"
              color="gray.600"
              _hover={{ bg: "gray.50" }}
            >
              Forgot password?
            </Button>
          </VStack>
        </VStack>
      </Box>
    </Flex>
  );
};

export default Login;
