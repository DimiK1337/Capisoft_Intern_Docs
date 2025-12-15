// src/pages/PrettyPageLayout.tsx
import type { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { type IconType } from "react-icons";
import {
  HiOutlineHome,
  HiOutlineChatBubbleLeftRight,
  HiOutlineHashtag,
  HiOutlineSquares2X2,
  HiOutlineBell,
  HiOutlineCog6Tooth,
  HiOutlineUser,
  HiArrowLeftStartOnRectangle,
} from "react-icons/hi2";

import {
  Box,
  Flex,
  VStack,
  HStack,
  Button,
  Input,
  Text,
  Avatar,
  Icon,
  Spacer,
} from "@chakra-ui/react";
import { useAuth } from "@/contexts/AuthContext";

// ---------------- Sidebar ----------------

type NavKey =
  | "dashboard"
  | "reviews"
  | "keywords"
  | "crawler"
  | "notifications"
  | "settings"
  | "users";

interface NavItem {
  key: NavKey;
  label: string;
  icon: IconType;
}

const NAV_ITEMS: NavItem[] = [
  { key: "dashboard", label: "Dashboard", icon: HiOutlineHome },
  { key: "reviews", label: "Reviews", icon: HiOutlineChatBubbleLeftRight },
  { key: "keywords", label: "Keywords", icon: HiOutlineHashtag },
  { key: "crawler", label: "Web crawler", icon: HiOutlineSquares2X2 },
  { key: "notifications", label: "Notifications", icon: HiOutlineBell },
  { key: "settings", label: "Settings", icon: HiOutlineCog6Tooth },
  { key: "users", label: "User management", icon: HiOutlineUser },
];

// map nav keys → URLs
const NAV_ROUTES: Record<NavKey, string> = {
  dashboard: "/dashboard",
  reviews: "/reviews",
  keywords: "/keywords",
  crawler: "/crawler",
  notifications: "/notifications",
  settings: "/settings",
  users: "/users",
};

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { logout } = useAuth()

  // This function exists for demo purpose and to ensure the user doesn't stray from the actually implemented paths
  const handleOnNavClick = (path: string) => {
    // If the path is /dashboard or /reviews -> navigate(path)
    // Else alert -> not implemented
    const implemented_paths = ["/dashboard", "/reviews"]
    if (implemented_paths.includes(path)) return navigate(path);
    alert(`${path} is not implemented`);
  }

  return (
    <Flex
      direction="column"
      w="260px"
      minH="100vh"
      bg="white"
      borderRightWidth="1px"
      borderColor="gray.200"
      py={6}
      px={4}
    >
      {/* Logo */}
      <Text
        fontSize="2xl"
        fontWeight="bold"
        className="urbanist-logo"
      >
        LOGO
      </Text>

      {/* Nav items */}
      <VStack align="stretch" mt={8} gap={2}>
        {NAV_ITEMS.map((item) => {
          const path = NAV_ROUTES[item.key];
          const isActive = location.pathname.startsWith(path);

          return (
            <Button
              key={item.key}
              onClick={() => handleOnNavClick(path)}
              justifyContent="flex-start"
              borderRadius="full"
              variant={isActive ? "solid" : "ghost"}
              bg={isActive ? "purple.500" : "transparent"}
              color={isActive ? "white" : "gray.700"}
              _hover={{
                bg: isActive ? "purple.600" : "gray.100",
              }}
              px={4}
              py={5}
            >
              <HStack gap={3}>
                <Icon as={item.icon} boxSize={5} />
                <Text>{item.label}</Text>
              </HStack>
            </Button>
          );
        })}
      </VStack>

      {/* Log out at bottom */}
      <Button
        mt="auto"
        justifyContent="flex-start"
        variant="ghost"
        borderRadius="full"
        color="gray.700"
        _hover={{ bg: "gray.100" }}
        px={4}
        py={5}
        onClick={() => logout()}
      >
        <HStack gap={3}>
          <Icon as={HiArrowLeftStartOnRectangle} boxSize={5} />
          <Text>Log out</Text>
        </HStack>
      </Button>
    </Flex>
  );
};

// ---------------- Top bar ----------------

interface TopBarProps {
  title: string;
}

const TopBar = ({ title }: TopBarProps) => {
  return (
    <Flex
      align="center"
      w="100%"
      px={8}
      py={4}
      bg="white"
      borderBottomWidth="1px"
      borderColor="gray.200"
    >
      <Text fontSize="2xl" fontWeight="semibold" color="black">
        {title}
      </Text>

      <Spacer />

      {/* Search */}
      <Input
        placeholder="Search"
        maxW="360px"
        mr={6}
        borderRadius="full"
        bg="gray.50"
        color="gray.500"
      />

      {/* User block */}
      <HStack gap={3}>
        <Avatar.Root>
          <Avatar.Fallback name="John Smith" />
          <Avatar.Image src="https://bit.ly/sage-adebayo" />
        </Avatar.Root>

        <VStack align="flex-start" gap={0}>
          <Text fontWeight="medium" color="gray.700">John Smith</Text>
          <Text fontSize="sm" color="gray.500">
            Admin
          </Text>
        </VStack>
      </HStack>
    </Flex>
  );
};

// ---------------- Main layout shell ----------------

interface PrettyPageLayoutProps {
  title: string;
  children: ReactNode;
}

const PrettyPageLayout = ({ title, children }: PrettyPageLayoutProps) => {
  return (
    <Flex bg="gray.100" minH="100vh">
      <Sidebar />

      <Flex direction="column" flex="1">
        <TopBar title={title} />

        {/* Main content area */}
        <Box as="main" flex="1" p={8} bg="gray.50" color="black">
          {children}
        </Box>
      </Flex>
    </Flex>
  );
};

export default PrettyPageLayout;
