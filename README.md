# 🍽️ Recipe App — React + Chakra UI

Een volledig responsive, dark-mode ondersteunde Recipe App gebouwd met React, Chakra UI en data van de Edamam API.  
Dit project is gemaakt als onderdeel van de Winc Academy React-module.

De app bestaat uit:
- Een overzichtspagina met alle recepten
- Een detailpagina met volledige recept-informatie
- Zoekfunctie
- Health label filtering
- Dark mode switch
- Smooth scroll-to-top werking
- Volledig gebouwd met Chakra UI componenten

---

## ✨ Features

### ✔ Twee schermen
- **RecipeListPage** — overzicht van alle recepten  
- **RecipePage** — details van een geselecteerd recept

### ✔ Functionaliteit
- Zoeken op receptnaam
- Filteren op health labels (Vegan, Vegetarian, Gluten-Free, etc.)
- Klikbaar recept → opent detailpagina
- Terugknop naar overzicht
- Automatisch naar boven scrollen op detailpagina

### ✔ Recept details
Elke geselecteerde recipe toont:
- Naam
- Afbeelding
- Meal type(s)
- Dish type(s)
- Cooking time (met “N/A” fallback)
- Diet labels
- Alle health labels
- Cautions
- Ingrediënten
- Servings
- Nutrienten (kcal, protein, carbs, fat, cholesterol, sodium)

### ✔ Design
- Volledig opgebouwd met **Chakra UI**
- Responsive tot 320px breedte
- Dark mode switch (Moon / Sun icons)
- OS-color-scheme detectie bij eerste load

---

## 🧠 Gebruikte technologieën

- **React 17**
- **Chakra UI v1**
- **Vite**
- **JavaScript (ES6)**
- **Edamam API dataset (JSON)**

---

## ⚠️ Belangrijke bugfixes & opgelost tijdens het project

Tijdens het bouwen kwamen verschillende diepere technische problemen naar voren, die zijn opgelost:

### ❌ *Probleem 1:* React 19 werkte niet met Chakra UI v1  
Chakra UI v1 gebruikt `ReactDOM.render()`, wat is verwijderd in React 18+.

**Oplossing:**  
React gedowngraded naar 17.0.2

```bash
npm install react@17.0.2 react-dom@17.0.2 --legacy-peer-deps
