# CivilGuide

CivilGuide is a learning app made of clickable pictures. You click something in a picture, like the glass of water on a table, and it shows you how to get that thing or make it yourself. Every item has tutorials from level 1 to level 10. Level 1 is the simplest way and needs the fewest tools. Level 10 is the hardest and gives the best result, like a ceramic water filter or a full village water system.

The app also has a village map with six topics (water, food, electricity, housing, tools and healthcare), courses, a progress page with XP and levels, and settings.

## What's in here

- `index.html`, `site.css`, `site.js`: the website that explains CivilGuide
- `app/`: the app itself
- `img/`: the logo for the website

Inside `app/`:

- `index.html`: the app page
- `app.css`: all the app styles
- `app.js`: draws every page and handles clicks, progress and search
- `data.js`: the village topics, courses and level names
- `tutorials.js`: the level 1 to 10 tutorials (meat, cloth and water so far)
- `objects.js`: the click areas for every object on the table photo
- `scene.jpg`: the table photo
- `img/`: pictures for tutorial steps go here

## Running it

There is nothing to install or build. Open `index.html` in a browser, or open `app/index.html` to go straight to the app.

To put it online with GitHub Pages, push this folder to a repo, go to Settings > Pages, and pick the main branch and the root folder. The site will be at `https://<your-username>.github.io/<repo-name>/` and the app at `.../app/`.

## Adding pictures

Every tutorial step has a spot for a picture. Name the picture `<item>-<level>-<step>.jpg` and put it in `app/img/`. For example, `app/img/water-4-2.jpg` is step 2 of water level 4. It shows up in the app by itself.

Each step also has an "Image prompt" you can copy into an image generator to make that picture.

Topic, course and lesson pictures work the same way: `topic-water.jpg`, `course-water.jpg` and `lesson-water-1.jpg`.

To use a picture for the village map, put it in `app/` and set `MAP_IMAGE` at the top of `app/data.js` to its file name.

## Adding tutorials

Tutorials live in `app/tutorials.js`. Each item has 10 levels, and each level has a title, what you need, an optional safety note and a list of steps. `OBJ_TUTORIAL` at the bottom says which object on the table opens which tutorial.

## Progress

Progress is saved in the browser (localStorage), so it stays on that device. Settings has a button to reset it.
