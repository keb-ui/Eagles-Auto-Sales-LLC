# Project rules

- Use Bun's test runner for inventory data tests beside the data module so listing prices and supplied details can be checked without adding dependencies.
- Represent unknown inventory prices and mileage as null and render pending labels in cards and details so incomplete listings never advertise fabricated numeric values.
- Render supplied exterior and interior colors in the shared vehicle detail specs, omitting unknown colors so all listings use the same presentation.