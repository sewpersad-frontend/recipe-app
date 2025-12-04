// src/App.jsx

/*
========================================================
 UITLEG
========================================================
Deze component is de "root" van de hele applicatie.

1. We importeren ChakraProvider om Chakra UI usable te maken.
2. We houden een state bij: selectedRecipe.
3. Als selectedRecipe = null → gebruiker ziet de lijstpagina.
4. Als selectedRecipe bevat een recept → gebruiker ziet de detailpagina.
5. We geven functies door om recepten te selecteren of terug te gaan.
6. Dark mode toggle knop wordt ook hier geplaatst.

Alles in deze file bestuurt welke pagina zichtbaar is.
========================================================
*/

import { useState } from "react";
import { ChakraProvider, Box, Container } from "@chakra-ui/react";
import RecipeListPage from "./pages/RecipeListPage";
import RecipePage from "./pages/RecipePage";
import ColorModeToggle from "./components/ColorModeToggle";
import theme from "./theme";

function App() {
  // Houdt bij welk recept is aangeklikt (default = niks)
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // Wordt aangeroepen door RecipeListPage wanneer iemand op een item klikt
  const handleSelectRecipe = (recipe) => {
    setSelectedRecipe(recipe);
  };

  // Wordt gebruikt in RecipePage om terug naar de lijst te gaan
  const handleBackToList = () => {
    setSelectedRecipe(null);
  };

  return (
    <ChakraProvider theme={theme}>
      <Box minH="100vh">
        
        {/* Dark mode button rechtsboven */}
        <Box p={4} display="flex" justifyContent="flex-end">
          <ColorModeToggle />
        </Box>

        {/* Container voor inhoud */}
        <Container maxW="6xl" pb={8}>
          
          {/* Als een recept is geselecteerd → detailpagina tonen */}
          {selectedRecipe ? (
            <RecipePage recipe={selectedRecipe} onBack={handleBackToList} />
          ) : (
            // Anders → lijstpagina tonen
            <RecipeListPage onSelectRecipe={handleSelectRecipe} />
          )}

        </Container>
      </Box>
    </ChakraProvider>
  );
}

export default App;
