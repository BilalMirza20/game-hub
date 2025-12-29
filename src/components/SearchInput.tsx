import { Input, Box, Icon } from "@chakra-ui/react";
import { BsSearch } from "react-icons/bs";

const SearchInput = () => {
  return (
    <Box position="relative" width="100%">
      <Icon
        as={BsSearch}
        position="absolute"
        left="10px"
        top="50%"
        transform="translateY(-50%)"
        color="gray.400"
        zIndex={2}
        pointerEvents="none"
      />
      <Input
        placeholder="Search games..."
        borderRadius={20}
        variant="outline"
        pl="40px" // Add padding to make room for the icon
      />
    </Box>
  );
};

export default SearchInput;
