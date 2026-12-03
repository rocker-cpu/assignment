# Custom Handlebars Helpers with Filtered API Data

A React + Vite practical assignment that fetches one product from the DummyJSON API and displays it using a Handlebars template.

## Requirements covered

1. Fetches one product object from `https://dummyjson.com/products/1`.
2. Registers the custom `formatCurrency` Handlebars helper at module level, before the React component renders.
3. Formats the product price as USD currency (for example, `$549.00`).
4. Loops through the `tags` array using Handlebars `{{#each tags}}`.
5. Uses the built-in `@first` variable to apply `tag--first` to the first tag only.
6. Shows a loading message and does not compile/render the Handlebars template until the API data has arrived.
7. Includes an error state if the API request fails.

## How to run

You need Node.js and npm installed.

1. Open this project folder in VS Code or another editor.
2. Open a terminal in this folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

The production files will be generated in the `dist` folder.

## Important implementation notes

- `Handlebars.registerHelper("formatCurrency", ...)` is declared outside the React component, so it is registered before the component renders.
- The `useEffect` hook has an empty dependency array because the product is fetched when the component mounts.
- The API request uses `AbortController` so it can be cancelled if the component unmounts.
- The template is compiled once at module level. It is executed with `productTemplate(product)` only after the loading state has finished and product data exists.
- The first tag receives the `tag--first` CSS class through `{{#if @first}}`. Other tags receive only the regular `tag` class.
