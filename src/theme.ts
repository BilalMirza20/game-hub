import { createSystem, defaultConfig } from "@chakra-ui/react";

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        // your color tokens
      },
    },
  },
  globalCss: {
    // Set light mode as default
    ":root": {
      colorScheme: "dark",
    },
  },
});