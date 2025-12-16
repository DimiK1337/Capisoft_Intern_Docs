import React from "react";
import {
  Box,
  Flex,
  VStack,
  HStack,
  Text,
  SimpleGrid,
  Badge,
  Button,
  Avatar
} from "@chakra-ui/react";

import PrettyPageLayout from "../general_layout/PrettyPageLayout";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
} from "recharts";


// ---------------- Demo data ----------------

const analyticsData = [
  { month: "Jan", removed: 3200, sent: 900, rejected: 200 },
  { month: "Feb", removed: 4100, sent: 1100, rejected: 250 },
  { month: "Mar", removed: 3800, sent: 950, rejected: 230 },
  { month: "Apr", removed: 4200, sent: 1200, rejected: 260 },
  { month: "May", removed: 4700, sent: 1400, rejected: 280 },
  { month: "Jun", removed: 5200, sent: 1500, rejected: 300 },
  { month: "Jul", removed: 5400, sent: 1600, rejected: 310 },
  { month: "Aug", removed: 5600, sent: 1700, rejected: 320 },
  { month: "Sep", removed: 5300, sent: 1650, rejected: 290 },
  { month: "Oct", removed: 5000, sent: 1500, rejected: 270 },
  { month: "Nov", removed: 4800, sent: 1400, rejected: 260 },
  { month: "Dec", removed: 4600, sent: 1300, rejected: 240 },
];

const newNoticesData = [
  { label: "W1", value: 1800 },
  { label: "W2", value: 2100 },
  { label: "W3", value: 2300 },
  { label: "W4", value: 2395 },
];


const notifications = [
  {
    id: 1,
    title: "Mademoiselle 3.4fl.oz 100 ml perfume, CHANEL",
    url: "https://yourproducturlgoeshere1122.com",
    time: "1 min ago",
  },
  {
    id: 2,
    title: "Cigarettes Crush balls Aroma, BLUE",
    url: "https://yourproducturlgoeshere1122.com",
    time: "2 mins ago",
  },
  {
    id: 3,
    title: "Pokémon Enamel Pins Lot you can choose from",
    url: "https://yourproducturlgoeshere1122.com",
    time: "2 mins ago",
  },
  {
    id: 4,
    title: "4 PCS Herb Tobacco Spice Grinder, COMBAT",
    url: "https://yourproducturlgoeshere1122.com",
    time: "2 mins ago",
  },
];

const fakeSellers = [
  { name: "Rose Meadows", listing: "#2464" },
  { name: "Madden Esparza", listing: "#6345" },
  { name: "Edison Norman", listing: "#9815" },
  { name: "Terrance Conner", listing: "#9245" },
  { name: "Curtis Valentine", listing: "#2390" },
];

// ---------------- Small reusable bits ----------------

interface StatCardProps {
  label: string;
  value: string;
  sublabel: string;
}

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  sublabel,
}) => {
  return (
    <Box
      bg="white"
      borderRadius="2xl"
      p={6}
      boxShadow="sm"
    >
      <Text fontSize="sm" color="gray.500" mb={3}>
        {label}
      </Text>

      <HStack align="baseline" gap={3}>
        <Text fontSize="3xl" fontWeight="bold">
          {value}
        </Text>
        <Badge
          borderRadius="full"
          px={2}
          py={1}
          bg="green.50"
          color="green.500"
          fontSize="xs"
        >
          ↑ 20.5%
        </Badge>
      </HStack>

      <Text fontSize="sm" color="gray.500" mt={2}>
        {sublabel}
      </Text>
    </Box>
  );
};

const NewNoticesCard: React.FC = () => {
  return (
    <Box
      bg="white"
      borderRadius="2xl"
      p={6}
      boxShadow="sm"
    >
      <Flex align="stretch" gap={4}>
        {/* Left: text */}
        <VStack align="flex-start" gap={3} flex="1">
          <Text fontSize="sm" color="gray.500">
            New Notices
          </Text>

          <HStack align="baseline" gap={3}>
            <Text fontSize="3xl" fontWeight="bold">
              2395
            </Text>
            <Badge
              borderRadius="full"
              px={2}
              py={1}
              bg="green.50"
              color="green.500"
              fontSize="xs"
            >
              ↑ 20.5%
            </Badge>
          </HStack>

          <Text fontSize="sm" color="gray.500">
            October 2023
          </Text>
        </VStack>

        {/* Right: tiny area chart */}
        <Box
          w="120px"
          h="70px"
          alignSelf="center"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={newNoticesData}>
              <Area
                type="monotone"
                dataKey="value"
                stroke="#4ade80"      // soft green line
                fill="#bbf7d0"        // light green fill
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </Flex>
    </Box>
  );
};


// ---------------- Main page ----------------

const DashboardPage: React.FC = () => {
  return (
    <PrettyPageLayout title="Dashboard">
      <VStack align="stretch" gap={6}>
        {/* Date row */}
        <Text fontSize="md" color="gray.600">
          Wed, Oct 27
        </Text>

        {/* Stat cards */}
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={6}>
          <StatCard
            label="Number of Takedowns"
            value="593568"
            sublabel="October 2023"
          />
          <StatCard
            label="% of Goods Scraped"
            value="92.85%"
            sublabel="October 2023"
          />
          <NewNoticesCard />   {/* ⬅ here */}
        </SimpleGrid>


        {/* Analytics + right column */}
        <Flex direction={{ base: "column", xl: "row" }} gap={6}>
          {/* Analytics chart */}
          <Box
            flex="2"
            bg="white"
            borderRadius="2xl"
            p={6}
            boxShadow="sm"
          >
            <Text
              fontSize="md"
              fontWeight="medium"
              mb={4}
            >
              Analytics
            </Text>

            <Box w="100%" h="475px">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={analyticsData}
                  margin={{ top: 30, right: 16, left: 0, bottom: 0 }} // reduce bottom space
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <Tooltip />

                  {/* Legend sits near the top like in Figma */}
                  <Legend
                    verticalAlign="top"
                    align="center"
                    iconType="circle"
                    wrapperStyle={{ paddingBottom: 12 }}
                  />

                  {/* Colored bars instead of black */}
                  <Bar
                    dataKey="removed"
                    name="Listings Removed"
                    fill="#a5b4fc"          // soft indigo
                    barSize={18}
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="sent"
                    name="Notices Sent"
                    fill="#6ee7b7"          // mint green
                    barSize={18}
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="rejected"
                    name="Notices Rejected"
                    fill="#fb7185"          // soft red
                    barSize={18}
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Box>

          {/* Right column */}
          <VStack flex="1" align="stretch" gap={6}>
            {/* Top 5 Fake Sellers */}
            <Box
              bg="white"
              borderRadius="2xl"
              p={6}
              boxShadow="sm"
            >
              <Flex align="center" mb={4}>
                <Text
                  fontSize="md"
                  fontWeight="medium"
                >
                  Top 5 Fake Sellers
                </Text>
                <Button
                  variant="plain"
                  ml="auto"
                  fontSize="sm"
                  color="gray.500"
                  bg="transparent"
                  px={0}
                  _hover={{ bg: "transparent", textDecoration: "underline" }}
                >
                  View all
                </Button>
              </Flex>

              <VStack align="stretch" gap={3}>
                {fakeSellers.map((seller) => (
                  <Flex key={seller.name} align="center">
                    <Box
                      w="32px"
                      h="32px"
                      borderRadius="full"
                      bg="purple.100"
                      mr={3}
                    />
                    <VStack
                      align="flex-start"
                      gap={0}
                      flex="1"
                    >
                      <Text fontSize="sm" fontWeight="medium">
                        {seller.name}
                      </Text>
                      <Text fontSize="xs" color="gray.500">
                        Company name
                      </Text>
                    </VStack>
                    <Text
                      fontSize="sm"
                      color="gray.600"
                      whiteSpace="nowrap"
                    >
                      Listing {seller.listing}
                    </Text>
                  </Flex>
                ))}
              </VStack>
            </Box>


            {/* Top Admin */}
            <Box
              bg="white"
              borderRadius="2xl"
              p={6}
              boxShadow="sm"
              
            >
              <Flex align="center" mb={4}>
                <Text fontSize="md" fontWeight="medium">
                  Top Admin
                </Text>
                <Button
                  variant="plain"
                  ml="auto"
                  fontSize="sm"
                  color="gray.500"
                  bg="transparent"
                  px={0}
                  _hover={{ bg: "transparent", textDecoration: "underline" }}
                >
                  View all
                </Button>
              </Flex>

              {/* Avatar left, pill+button column right */}
              <Flex alignItems="center" gap={4}>
                {/* Left: avatar + name */}
                <HStack gap={3}>
                  <Avatar.Root>
                    <Avatar.Fallback name="Carl Meadows" />
                    <Avatar.Image src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&w=400" />
                  </Avatar.Root>

                  <VStack align="flex-start" gap={0}>
                    <Text fontSize="sm" fontWeight="medium">
                      Carl Meadows
                    </Text>
                    <Text fontSize="xs" color="gray.500">
                      Admin
                    </Text>
                  </VStack>
                </HStack>

                {/* Right: pill + button in a column */}
                <Flex
                  direction="column"
                  ml="auto"
                  gap={3}
                  w="50%"          // tweak this until it visually matches Figma
                >
                  <Box
                    bg="gray.100"
                    borderRadius="full"
                    px={4}
                    py={2}
                    w="100%"
                  >
                    <Text fontSize="xs" color="gray.500">
                      Notices Reviewed:&nbsp;
                      <Text
                        as="span"
                        fontWeight="bold"
                        fontSize="sm"
                        color="gray.800"
                      >
                        23,353
                      </Text>
                    </Text>
                  </Box>

                  <Button
                    borderRadius="full"
                    bg="purple.500"
                    color="white"
                    fontSize="sm"
                    w="100%"
                    _hover={{ bg: "purple.600" }}
                  >
                    View Details
                  </Button>
                </Flex>
              </Flex>
            </Box>


          </VStack>
        </Flex>

        {/* Notifications table */}
        <Box
          bg="white"
          borderRadius="2xl"
          p={6}
          boxShadow="sm"
        >
          <Flex align="center" mb={4}>
            <Text
              fontSize="md"
              fontWeight="medium"
            >
              Notifications of Take Downs
            </Text>
            <Button
              variant="plain"
              ml="auto"
              fontSize="sm"
              color="gray.500"
              bg="transparent"
              px={0}
              _hover={{ bg: "transparent", textDecoration: "underline" }}
            >
              View all
            </Button>
          </Flex>

          <VStack align="stretch" gap={0}>
            {notifications.map((item, idx) => (
              <Flex
                key={item.id}
                align="baseline"
                py={3}
                borderTopWidth={idx === 0 ? "0" : "1px"}
                borderColor="gray.100"
              >
                <VStack
                  align="flex-start"
                  gap={1}
                  flex="1"
                >
                  <Text fontSize="sm">
                    {item.title}
                  </Text>
                  <Text fontSize="xs" color="gray.500">
                    {item.url}
                  </Text>
                </VStack>
                <Text
                  fontSize="xs"
                  color="gray.500"
                  whiteSpace="nowrap"
                >
                  {item.time}
                </Text>
              </Flex>
            ))}
          </VStack>
        </Box>
      </VStack>
    </PrettyPageLayout>
  );
};

export default DashboardPage;
