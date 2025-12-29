import { Menu } from "@ark-ui/react";
import { Button, HStack, Box, Icon } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";

interface Props {
  onSelectSortOrder: (sortOrder: string) => void;
  sortOrder: string;
}

const SortSelector = ({ onSelectSortOrder, sortOrder }: Props) => {
  const sortOrders = [
    { value: "", label: "Relevance" },
    { value: "-added", label: "Date added" },
    { value: "name", label: "Name" },
    { value: "-released", label: "Release date" },
    { value: "-metacritic", label: "Popularity" },
    { value: "-rating", label: "Average rating" },
  ];
  const currentSortOrder = sortOrders.find(
    (order) => order.value === sortOrder
  );
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="subtle">
          <HStack gap={2}>
            <Box>{currentSortOrder?.label || "Relevance"}</Box>
            <Icon as={BsChevronDown as any} />
          </HStack>
        </Button>
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content
          style={{
            background: "#1A202C",
            borderRadius: "8px",
            padding: "8px 0",
            width: "220px",
            zIndex: 1500,
          }}
        >
          {sortOrders.map((order) => (
            <Menu.Item
              key={order.value}
              value={order.value}
              onSelect={() => onSelectSortOrder(order.value)}
              style={{
                padding: "8px 16px",
                cursor: "pointer",
              }}
            >
              {order.label}
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  );
};

export default SortSelector;
