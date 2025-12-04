// src/pages/RecipeListPage.jsx

/*
========================================================
 UITLEG
========================================================
1. We halen de data binnen van src/utils/data.js
2. We zetten twee stukjes state op:
   - searchTerm: om te zoeken op naam
   - healthFilter: om te filteren op labels zoals vegan, gluten-free etc.
3. We filteren ALLE recepten op basis van:
   - naam (searchTerm)
   - health filter (label)
4. Daarna tonen we alle recepten in een grid.
5. Wanneer je op een recept klikt → roep je onSelectRecipe(recipe) aan.
   Deze functie komt van App.jsx en toont RecipePage.
========================================================
*/

import { useState } from "react";
import {
  Box,
  Heading,
  SimpleGrid,
  Image,
  Text,
  Tag,
  Stack,
  Badge,
  Input,
  Select,
} from "@chakra-ui/react";
import { data } from "../utils/data";

function RecipeListPage({ onSelectRecipe }) {
  const [searchTerm, setSearchTerm] = useState(""); // Zoeken op naam
  const [healthFilter, setHealthFilter] = useState(""); // Filteren op labels

  // Haal alle recepten uit de API data
  const recipes = data.hits.map((hit) => hit.recipe);

  // Filter logic
  const filteredRecipes = recipes.filter((recipe) => {
    const lowerTerm = searchTerm.toLowerCase();

    // Filter op naam
    const matchName = recipe.label.toLowerCase().includes(lowerTerm);

    // Maak 1 lijst van alle health & diet labels
    const labels = [
      ...(recipe.healthLabels || []),
      ...(recipe.dietLabels || []),
    ].map((l) => l.toLowerCase());

    // Filter op health label
    const matchHealth =
      !healthFilter || labels.includes(healthFilter.toLowerCase());

    return matchName && matchHealth;
  });

  return (
    <Box>
      <Heading mb={4}>Recipes</Heading>

      {/*  Zoekbalk + label filter */}
      <Stack
        direction={{ base: "column", md: "row" }}
        spacing={4}
        mb={6}
        align="stretch"
      >
        {/* Zoek op naam */}
        <Input
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Filter op health label */}
        <Select
          placeholder="Filter by health label"
          value={healthFilter}
          onChange={(e) => setHealthFilter(e.target.value)}
        >
          <option value="Vegan">Vegan</option>
          <option value="Vegetarian">Vegetarian</option>
          <option value="Pescatarian">Pescatarian</option>
          <option value="Gluten-Free">Gluten-Free</option>
          <option value="Sesame-Free">Sesame-Free</option>
        </Select>
      </Stack>

      {/* Grid met recepten */}
      <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
        {filteredRecipes.map((recipe) => (
          <Box
            key={recipe.label}
            borderWidth="1px"
            borderRadius="lg"
            overflow="hidden"
            cursor="pointer"
            _hover={{ boxShadow: "lg", transform: "translateY(-4px)" }}
            transition="all 0.2s"
            onClick={() => onSelectRecipe(recipe)} //  recept openen
          >
            <Image
              src={recipe.image}
              alt={recipe.label}
              w="100%"
              h="180px"
              objectFit="cover"
            />

            <Box p={4}>
              <Heading as="h3" size="md" mb={2}>
                {recipe.label}
              </Heading>

              {/* Meal + Dish labels */}
              <Stack direction="row" spacing={2} mb={2} flexWrap="wrap">
                {recipe.mealType?.map((meal) => (
                  <Badge key={meal} colorScheme="teal">
                    {meal}
                  </Badge>
                ))}
                {recipe.dishType?.map((dish) => (
                  <Badge key={dish} colorScheme="purple">
                    {dish}
                  </Badge>
                ))}
              </Stack>

              {/* Diet labels */}
              {recipe.dietLabels?.length > 0 && (
                <Text fontSize="sm" mb={2}>
                  <strong>Diet:</strong> {recipe.dietLabels.join(", ")}
                </Text>
              )}

              {/* Cautions */}
              {recipe.cautions?.length > 0 && (
                <Text fontSize="sm" color="red.500">
                  <strong>Cautions:</strong> {recipe.cautions.join(", ")}
                </Text>
              )}

              {/* Health labels */}
              <Stack direction="row" spacing={2} mt={3} flexWrap="wrap">
                {recipe.healthLabels?.includes("Vegan") && (
                  <Tag colorScheme="green">Vegan</Tag>
                )}
                {recipe.healthLabels?.includes("Vegetarian") && (
                  <Tag colorScheme="blue">Vegetarian</Tag>
                )}
              </Stack>
            </Box>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}

export default RecipeListPage;
