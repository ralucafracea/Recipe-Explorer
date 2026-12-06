# Recipe Explorer Project

## 1. Initial idea

When I want to cook something, I search for recipes on sites full of ads and I always forget where I found the recipes I liked. Therefore, I want to make a small app where I can search for a recipe, read it in a clean way and save the ones I like.

## 2. Scope

The scope is that anyone can find a recipe in a few seconds, either by its name, category or type of cuisine (area), see what ingredients they need and how to make it, along with a picture of the final dish.
The user can add a recipe to their favourites or remove it, and write a short note for a recipe, which they can later change or delete. The app will also remember the last few things they searched for, so they don't have to type them again.
As an optional feature, I'd like to add a link to the YouTube video of the recipe, when it has one.
The features deliberately left out would be accounts, editing a recipe, adding a recipe.

## 3. User journey

The user opens the app and types the dish they want to cook in the search bar, for example "pasta". A list of recipe cards appears, each card containing the name of the recipe and a picture. In case of typing something that doesn't exist, the app will display a "No recipes found" message.
In case the user doesn't have a dish in mind, they can go to the Browse page, choose a category or an area, for example "Italian", and look through the recipes displayed.
If the user decided what recipe to make, they will click on the recipe card and a recipe page opens, containing the ingredients and steps.
If the user likes a recipe, they can add it to their favourites and write a note, for example "less salt". The favourite recipes can be found on the Favourites page.

## 4. Application structure

A home page with the search box and recent searches.
A browse page showing recipes by category or area.
A recipe page showing one full recipe, the button for favourites and the form for a note.
A favourites page showing everything the user saved, or a message if no recipe was saved.
A not found page for non-existing addresses.
The routes will be `/`, `/browse`, `/recipe/:id`, `/favourites` and `*` for the not found page.
The reusable components will be `Layout`, `SearchBar`, `RecipeCard`, `RecipeGrid`, `StatusMessage`, `IngredientList`, `FavouriteButton` and `NoteForm`.

## 5. Data model

For search and browse results: id, name, image.
For the recipe page: id, name, category, area, image, instructions, ingredients {name, measure}.
For a favourite saved in localStorage: id, name, image.
For notes: id, text, updatedAt (date and time).

A search can't be empty and has to be between 2 and 50 characters long.
A note also can't be empty and can have at most 500 characters.
If a recipe has no picture or no instructions, I'll show a placeholder instead.

## 6. Data source

The recipes come from `https://www.themealdb.com/api/json/v1/1/`. I'll use it to search by name, get one recipe by id, get the list of categories and areas, and get the recipes from a category or an area.
Favourites, notes and recent searches are saved in localStorage.
While a request is running the user sees a spinner, if nothing is found the screen will display a "No recipes found" message, and if the request fails the display shows an error message with a Retry button.


## 7. Interface plan

The wireframes were made in Canva and can be found in `docs/wireframes/`.

- [Home](wireframes/Home_1.png)
- [Home (continued)](wireframes/Home_2.png)
- [Browse](wireframes/Browse.png)
- [Recipe](wireframes/Recipe.png)
- [Favourites](wireframes/Favourites_1.png)
- [Favourites (empty)](wireframes/Favourites_2.png)

The style is simple and elegant, with a cream background, black text and black buttons, so the food pictures bring the colour. The headings use "DM Serif Display", the text uses "Noto Serif Display" and the logo uses "Great Vibes".
On the recipe page, a full heart means the recipe is saved and an empty heart means it isn't. In the app, the pictures on the cards will have a straight bottom edge.
On mobile the layout stays the same, but the cards are shown one per row and on the recipe page the picture, ingredients and instructions are placed one under another.

## 8. Accessibility plan

I want the whole app to work with just the keyboard, so every link, card and button can be reached with Tab and opened with Enter.
Each page will have one main heading and the sections below it will follow in order, and all recipe pictures will have the meal's name as alt text.

## 9. Testing plan

I'll test the app by hand in the browser by going through the main journey: searching, browsing, opening a recipe, adding it to favourites and writing a note, then refreshing the page to check that everything is still saved. I'll also try what can go wrong, like a search with no results, an empty search, no internet connection, a recipe id that doesn't exist and an unknown page.

## 10. Task breakdown

1. Planning and wireframes + setting up the project (Vite, React Router, Material UI)
2. API code, the search and the recipe page
3. The browse page
4. The favourites, notes and recent searches
5. The not-found page
6. Testing
7. README, screenshots, final check

## 11. Changes during development
The instructions come as one big block of text, so I split them into numbered steps. Some recipes already had "STEP 1" or "1." written in them, so I removed that to not have the numbers twice. A few recipes still show as one long step because their text isn't split into lines.
When you search something or pick a category, it stays in the link (like `/?q=pasta`). This way, when you go back from a recipe, your results are still there.
On Browse you can pick a category or an area, but not both at once, because the API doesn't allow it.
he two dropdowns on Browse are the same, so I made one component (`FilterSelect`) and used it twice.
The favourites code ended up in 4 files instead of 2, because ESLint (the tool that checks the code) didn't like having everything in one file.
I used the `useLocalStorage` hook for the recent searches.
On a phone, the menu goes under the logo and I added a bit of space above the logo.
If you already searched for something, it can still show up without internet, because the browser remembers it.

## 12. Completion evidence

- [Home – desktop](screenshots/home-desktop.png)
- [Home – mobile](screenshots/home-mobile.png)
- [Browse – desktop](screenshots/browse-desktop.png)
- [Browse – mobile](screenshots/browse-mobile.png)
- [Recipe – desktop](screenshots/recipe-desktop.png)
- [Recipe – mobile](screenshots/recipe-mobile.png)
- [Favourites – desktop](screenshots/favourites-desktop.png)
- [Favourites – mobile](screenshots/favourites-mobile.png)
- [Not Found – desktop](screenshots/not_found-desktop.png)

All the must-have features from the scope were built: searching by name, browsing by category or area, the recipe page with the picture, ingredients and instructions, favourites, notes and recent searches, all saved in localStorage.
The app shows a spinner while loading, a message when nothing is found, an error with a Retry button when there is no internet, placeholders for missing data and a "page not found" screen.
The optional YouTube link was not added. The things I decided to leave out (accounts, editing or adding recipes, a backend and a second API) were not added either.
I tested the main journey and the error cases from the testing plan by hand, on desktop and on a phone-sized screen and checked accessibility with the keyboard and with Lighthouse. `npm run lint` and `npm run build` finish without errors and the project runs from a fresh clone with `npm install` and `npm run dev`.