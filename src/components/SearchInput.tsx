import { Input, Box, Icon } from "@chakra-ui/react";
import { useRef } from "react";
import { BsSearch } from "react-icons/bs";

interface Props {
  onSearch: (searchText: string) => void;
}

const SearchInput = ({ onSearch }: Props) => {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (ref.current) onSearch(ref.current.value);
      }}
    >
      <Box position="relative">
        <Icon
          as={BsSearch as any}
          position="absolute"
          left="10px"
          top="50%"
          transform="translateY(-50%)"
          color="gray.400"
          zIndex={2}
          pointerEvents="none"
        />
        <Input
          ref={ref}
          placeholder="Search games..."
          borderRadius={20}
          variant="outline"
          pl="40px" // Add padding to make room for the icon
        />
      </Box>
    </form>
  );
};

export default SearchInput;
