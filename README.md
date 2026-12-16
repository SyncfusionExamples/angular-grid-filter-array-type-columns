# Array Type Column Filtering in Angular Grid

This sample demonstrates filtering a Syncfusion Angular Grid column whose values are arrays. The **Ship Country** column stores multiple countries for each order, and the Grid exposes those values in a checkbox filter.

## Try array filtering

1. Start the application.
2. Open the filter menu for the **Ship Country** column.
3. Select a country checkbox, such as **USA** or **Germany**.
4. The Grid displays records containing the selected country in the `ShipCountry` array.
5. Select or clear multiple checkboxes to refine the filtered results.

## Run the sample

Install dependencies and start the Angular development server:

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser. The page reloads automatically when source files change.

## Build

Create a production build:

```bash
npm run build
```
