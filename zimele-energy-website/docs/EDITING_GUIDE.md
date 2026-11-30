# Working on this project yourself

## 1. Understand the entry points

`index.html` is the HTML shell. `src/main.jsx` starts React, imports shared styles and renders `App`. `src/App.jsx` puts the features and sections in the right order. This is where to look first when you want to understand the whole page.

## 2. Make your first edit

Open `src/data/siteContent.js`, find `heroCopy.body` and change one word. Save the file while `npm run dev` is running. Vite refreshes the browser automatically. This is the content layer: changing copy here does not require you to rewrite the hero component.

Next, inspect `modelCopy.paragraphs` and `processSteps`. Those arrays are mapped into React elements. Each object contains the content for one rendered item. Keep the same field names when editing them.

## 3. Understand a section component

Open `src/sections/ModelSection.jsx`. It imports copy and an image, then returns semantic HTML inside JSX. `className` connects an element to CSS. `.map()` turns the title lines and paragraphs into repeated elements. The `key` tells React which repeated item is which.

`src/sections/Sections.css` owns section spacing and responsive layouts. Desktop uses CSS Grid for the two-column sections. A media query changes them into mobile layouts. Avoid adding inline positioning to fix one screenshot; first check the container, gap and breakpoint rules.

## 4. Understand the state

The hero's active image and pause state are React state. `useCarousel` schedules a timeout, then clears it when its dependencies change or the component unmounts. The cleanup prevents old timers continuing after the view changes. `useReducedMotion` watches the visitor's motion preference.

`App` owns the current modal (`menu`, `fuel`, `contact` or `null`). One owner means two dialogs cannot accidentally open on top of each other. The shared Dialog uses the browser's native modal behaviour and restores keyboard focus when it closes.

The enquiry dialog stores values only in component memory. It validates before copying or opening a draft. No database or server submission is hidden behind that button.

## 5. Change the visual system

Use `src/styles/tokens.css` to change a colour or font. It is the shared source of truth. Keep the font roles separate: Ponomar is display type; Pontano Sans is body and UI type.

The four desktop links are centred with an independent absolutely positioned navigation group. Keep that rule: distributing the logo, navigation and contact button in one flex row will shift the links when their widths differ.

## 6. Check your change

Run `npm run check`. In the browser, check a wide screen and a narrow screen, then use Tab and Escape. Check the menu, hero controls, price panel and enquiry errors. A passing build checks that the code compiles; it does not prove the layout looks right.

For a convenient desktop-browser mobile view while developing, visit `/tests/browser/mobile.html`. This uses a real narrow iframe viewport; it is not part of the production build. You should still test the actual website on a phone before launch.

## 7. Save your work in Git

After creating your own GitHub repository, you can initialise Git in this folder:

```powershell
git init
git add .
git commit -m "Build approved Zimele Energy frontend"
```

Then use the repository's own instructions to add its exact remote URL. `node_modules`, `dist`, local environment files and logs are ignored. Never put secret API keys into frontend code: everything built for the browser can be read by visitors.
