# Recipe-Explorer

A small React app for finding recipes. You can search for a meal, browse recipes by category or by cuisine, read the full recipe and save the ones you like, with your own notes.

![Home page](docs/screenshots/home-desktop.png)

## Features

- Search recipes by name
- Browse recipes by category (like Seafood) or by area (like Italian)
- See the full recipe: picture, ingredients with quantities and step-by-step instructions
- Save recipes to your favourites
- Write, edit and delete a personal note for any recipe
- See your last 5 searches and search them again with one click
- Clear messages while loading, when nothing is found, when there is no internet and when some data is missing
- Works on desktop and on mobile and can be used with just the keyboard

Favourites, notes and recent searches are saved in the browser (localStorage), so no account is needed.

## Setup

You need [Node.js](https://nodejs.org/) version 20.19 or newer.

```bash
git clone https://github.com/ralucafracea/Recipe-Explorer.git
cd Recipe-Explorer
npm install
npm run dev
```

Then open the link shown in the terminal.
No API key or `.env` file is needed.

## Scripts

- `npm run dev` Starts the app locally with live reload
- `npm run build` Builds the final version of the app into `dist/`
- `npm run preview` Runs the buit version locally to check it
- `npm run lint` Checks the code for mistakes with ESLint

## Data source

All recipes come from [TheMealDB](https://www.themealdb.com/api.php), a free public API.

## Known limitations

- The app only shows what TheMealDB has, so the number of recipes is limited and everything is in English.
- Some recipes have messy instructions. Some of tmen have one long step and others include extra text like "Nutrition Facts".
- On Browse you can pick a category or an area, but not both at the same time because the API only filters by one.
- Favourites, notes and recent searches are saved only in this browser. They don't sync between devices and are lost if the browser data is cleared.
- Recipes you already searched for may still show up without internet, because the browser keeps a copy of them.

## Planning

The original plan, the wireframes and the changes made during development are in [docs/plan.md](docs/plan.md).