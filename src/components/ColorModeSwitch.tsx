import { HStack, Text } from "@chakra-ui/react";
import { ColorModeButton } from "../components/ui/color-mode";

const ColorModeSwitch = () => {
  return (
    <HStack>
      <ColorModeButton />
      <Text whiteSpace={"nowrap"}>Dark Mode</Text>
    </HStack>
  );
};

export default ColorModeSwitch;
