// src/components/ColorModeToggle.jsx

/*
========================================================
 UITLEG
========================================================
1. Chakra UI heeft een ingebouwde hook useColorMode.
2. Hiermee kun je het huidige thema uitlezen en wisselen tussen:
   - light
   - dark
3. Deze component toont een knop:
   - Zon icoon → als het dark mode is
   - Maan icoon → als het light mode is
========================================================
*/

import { IconButton, useColorMode } from "@chakra-ui/react";
import { MoonIcon, SunIcon } from "@chakra-ui/icons";

function ColorModeToggle() {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <IconButton
      aria-label="Toggle color mode"
      title="Toggle light/dark mode"
      onClick={toggleColorMode}
      icon={colorMode === "light" ? <MoonIcon /> : <SunIcon />}
      variant="ghost"
      size="md"
      rounded="full"
    />
  );
}

export default ColorModeToggle;
