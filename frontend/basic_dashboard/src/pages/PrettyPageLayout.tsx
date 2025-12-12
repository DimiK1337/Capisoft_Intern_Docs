
import { type IconType } from "react-icons";
import {
  HiOutlineHome,
  HiOutlineChatBubbleLeftRight,
  HiOutlineHashtag,
  HiOutlineSquares2X2,
  HiOutlineBell,
  HiOutlineCog6Tooth,
  HiOutlineUser,
  HiArrowLeftStartOnRectangle
} from "react-icons/hi2";


import {
  VStack,
  HStack,
  Button,
  Input,
  Text,
  For,
  Separator,
  Avatar
} from "@chakra-ui/react";


interface ClickableButtonProps {
  text: string;
  BtnIcon: IconType;
}
const ClickableButton = ({ text, BtnIcon }: ClickableButtonProps) => {

  return (
    <HStack >
      <BtnIcon /> {text}
    </HStack>
  );
};

const SideBar = () => {

  // Use the <For> component to loop over them
  const buttonData = {
    "Dashboard": HiOutlineHome,
    "Reviews": HiOutlineChatBubbleLeftRight,
    "Keywords": HiOutlineHashtag,
    "Web Crawler": HiOutlineSquares2X2,
    "Notifications": HiOutlineBell,
    "Settings": HiOutlineCog6Tooth,
    "User Management": HiOutlineUser
  };


  return (
    <VStack align='flex-start' h="100vh" justify="flex-start">

      {/* Logo Icon (text according to Figma, so fuck it) */}
      <Text className="urbanist-logo" ml={4} my={4}>LOGO</Text>

      {/* Clickable buttons */}
      <VStack align='flex-start' gap={42} ml={4}>
        <For each={Object.entries(buttonData)}>
          {
            (pair) => <ClickableButton text={pair[0]} BtnIcon={pair[1]} />
          }
        </For>
      </VStack>

      {/* Log out */}
      <VStack mt={"auto"} align={"flex-start"} mb={4} ml={4}>
        <ClickableButton text="Log out" BtnIcon={HiArrowLeftStartOnRectangle}/>
      </VStack>

    </VStack>
  );
}


const PrettyPageLayout = () => {
  return (
    <HStack align="flex-start" w="100%">
      {/* Sidebar */}
      <SideBar />

      <Separator orientation="vertical" />

      {/* Main Content */}
      <VStack flex="1" align="stretch">

        <HStack w="100%" align="center" px={4} py={2}>
          {/* Title (needs to be a prop) */}
          <Text>TITLE</Text>
          
          <HStack ml="auto" align="center">

            {/* Search bar */}
            <Input mr={4} maxW="600px" />

            {/* User icon & role (e.g: Admin) */}
            <HStack>
              <Avatar.Root>
                <Avatar.Fallback name="Segun Adebayo" />
                <Avatar.Image src="https://bit.ly/sage-adebayo" />
              </Avatar.Root>

              <VStack align="flex-start" >
                <Text textStyle="lg" whiteSpace="nowrap">
                  Full name
                </Text>
                <Text fontSize="sm">role</Text>
              </VStack>
            </HStack>

          </HStack>

        </HStack>

        {/* Child page content goes here */}
      </VStack>
    </HStack>
  );
};


export default PrettyPageLayout;