# Revenue Aggregator

A small React app that aggregates product revenue across multiple branches.

Live demo: https://revenue-aggregator-psi.vercel.app/

## What it does

- Fetches `api/branch1.json`, `api/branch2.json`, and `api/branch3.json` in parallel.
- Merges products that are sold across branches and sums their revenue.
- Displays the result in a table sorted alphabetically by product name.
- Lets you filter the table by product name (case-insensitive).
- Shows a total revenue row at the bottom that updates as you filter.
- Shows a loading state while the branch data is being fetched.

## Project structure

```
public/api/                    Mock branch revenue data (branch1-3.json)
src/App.js                     Composes the search bar and table
src/hooks/useProductRevenue.js Fetches branches, merges and sorts products
src/components/SearchBar.js    Label + input for filtering by product name
src/components/RevenueTable.js Table of products and their total revenue
src/formatNumber.js            Shared number formatting helper
```

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm test`

Runs the test suite in watch mode.

### `npm run build`

Builds the app for production to the `build` folder.
