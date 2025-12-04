// src/pages/RecipePage.jsx

/*
========================================================
UITLEG
========================================================
1. Deze pagina toont ALLE details van 1 recept.
2. We gebruiken useEffect om bij het openen van de pagina naar boven te scrollen.
3. We tonen:
   - Afbeelding
   - Naam
   - MealType / DishType
   - Cooking time
   - Diet labelsa
   - Health labels
   - Cautions
   - Ingrediënten
   - Nutrients (energie, vetten, koolhydraten etc.)
4. De "Back" knop roept onBack() aan → terug naar RecipeListPage.
========================================================
*/

import { useEffect } from "react";
import {
  Box,
  Heading,
  Text,
  Image,
  Stack,
  Badge,
  Tag,
  Button,
  SimpleGrid,
  List,
  ListItem,
} from "@chakra-ui/react";

function RecipePage({ recipe, onBack }) {

  // Scroll automatisch naar boven bij openen
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [recipe.label]);

  // Nutrients helper functies
  const nutrients = recipe.totalNutrients || {};
  const getNutrient = (code) => nutrients[code]?.quantity?.toFixed(0);
  const getUnit = (code) => nutrients[code]?.unit;

  return (
    <Box>
      {/* Terug knop */}
      <Button mb={4} onClick={onBack}>
        ← Back to recipes
      </Button>

      {/* Bovenste gedeelte: afbeelding + algemene info */}
      <Stack
        direction={{ base: "column", md: "row" }}
        spacing={8}
        align="flex-start"
      >
        {/* Afbeelding */}
        <Box flex="1">
          <Image
            src={recipe.image}
            alt={recipe.label}
            borderRadius="lg"
            w="100%"
            maxH="320px"
            objectFit="cover"
          />
        </Box>

        {/* Recept info */}
        <Box flex="2">
          <Heading mb={2}>{recipe.label}</Heading>

          {/* Meal + Dish */}
          <Stack direction="row" spacing={2} mb={3} flexWrap="wrap">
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

          <Text mb={1}>
            <strong>Cooking time:</strong>{" "}
            {recipe.totalTime > 0 ? `${recipe.totalTime} min` : "N/A"}
          </Text>

          <Text mb={3}>
            <strong>Servings:</strong> {recipe.yield}
          </Text>

          {/* Diet labels */}
          {recipe.dietLabels?.length > 0 && (
            <Box mb={3}>
              <Text fontWeight="bold" mb={1}>
                Diet:
              </Text>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                {recipe.dietLabels.map((lbl) => (
                  <Tag key={lbl} colorScheme="orange">
                    {lbl}
                  </Tag>
                ))}
              </Stack>
            </Box>
          )}

          {/* Health labels */}
          {recipe.healthLabels?.length > 0 && (
            <Box mb={3}>
              <Text fontWeight="bold" mb={1}>
                Health labels:
              </Text>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                {recipe.healthLabels.map((lbl) => (
                  <Tag key={lbl}>{lbl}</Tag>
                ))}
              </Stack>
            </Box>
          )}

          {/* Cautions */}
          {recipe.cautions?.length > 0 && (
            <Box mb={3}>
              <Text fontWeight="bold" mb={1} color="red.500">
                Cautions:
              </Text>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                {recipe.cautions.map((c) => (
                  <Tag key={c} colorScheme="red">
                    {c}
                  </Tag>
                ))}
              </Stack>
            </Box>
          )}
        </Box>
      </Stack>

      {/* Ingrediënten & Nutrition */}
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8} mt={8}>
        
        {/* Ingrediënten */}
        <Box>
          <Heading as="h3" size="md" mb={3}>
            Ingredients
          </Heading>
          <List spacing={2}>
            {recipe.ingredientLines?.map((line) => (
              <ListItem key={line}>• {line}</ListItem>
            ))}
          </List>
        </Box>

        {/* Nutrition facts */}
        <Box>
          <Heading as="h3" size="md" mb={3}>
            Nutrients
          </Heading>
          <List spacing={1} fontSize="sm">
            <ListItem>
              <strong>Energy:</strong> {getNutrient("ENERC_KCAL")} {getUnit("ENERC_KCAL")}
            </ListItem>
            <ListItem>
              <strong>Protein:</strong> {getNutrient("PROCNT")} {getUnit("PROCNT")}
            </ListItem>
            <ListItem>
              <strong>Fat:</strong> {getNutrient("FAT")} {getUnit("FAT")}
            </ListItem>
            <ListItem>
              <strong>Carbs:</strong> {getNutrient("CHOCDF")} {getUnit("CHOCDF")}
            </ListItem>
            <ListItem>
              <strong>Cholesterol:</strong> {getNutrient("CHOLE")} {getUnit("CHOLE")}
            </ListItem>
            <ListItem>
              <strong>Sodium:</strong> {getNutrient("NA")} {getUnit("NA")}
            </ListItem>
          </List>
        </Box>

      </SimpleGrid>
    </Box>
  );
}

export default RecipePage;
