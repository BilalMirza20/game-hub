import { Badge } from "@chakra-ui/react";

interface Props {
  score: number;
}

const CriticScore = ({ score }: Props) => {
  let color = score > 75 ? "green" : score > 60 ? "yellow" : "";

  return (
    <Badge colorScheme={color} padding={2} fontSize="14px" borderRadius="40px">
      {score}
    </Badge>
  );
};

export default CriticScore;
