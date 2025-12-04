// src/theme.js

/*
========================================================
UITLEG
========================================================
1. Chakra UI heeft een "extendTheme" functie.
2. We zeggen hiermee:
   - initialColorMode = systeemdarkmode (default)
   - useSystemColorMode = true (volgt laptop/telefoon)
3. Hierdoor werkt je app automatisch met dark/light mode
   + toggle knop.
========================================================
*/

import { extendTheme } from "@chakra-ui/react";

const config = {
  initialColorMode: "system",
  useSystemColorMode: true,
};

const theme = extendTheme({ config });

export default theme;
