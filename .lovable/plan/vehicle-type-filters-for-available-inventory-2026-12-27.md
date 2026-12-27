# Vehicle type filters for available inventory

Add **All, Cars, Trucks, and SUVs** buttons directly below the “Our Current Inventory” heading and above the available-vehicle grid.

## Behavior
- **All** is selected when the page opens and preserves the current inventory order.
- **Cars** includes sedans, hatchbacks, and minivans.
- **Trucks** includes pickups, and **SUVs** includes sport-utility vehicles.
- Each button shows its current available-vehicle count; sold vehicles never contribute to these counts.
- Selecting a button updates the existing grid in place without reloading or leaving the page.
- The selected button is clearly highlighted, keyboard accessible, and labeled with its pressed state.
- Buttons wrap cleanly on smaller screens, and vehicle cards keep their current size and layout.
- Opening a filtered vehicle still opens the existing detail popup with its photos and contact actions.
- The separate Sold section remains unchanged.

## Data cleanup
Two available vehicles currently have no body type: the 2015 Ford F-150 XL and 2009 Honda CR-V EX. Add **Truck** and **SUV** respectively so neither disappears from its intended filter. No prices, photos, mileage, ordering, or sold-vehicle details change.

## Technical details
- Update `src/components/FeaturedCars.tsx` with the selected filter, a small reusable category-filter function, the button row, and the filtered available-vehicle grid.
- Add only the two missing available-vehicle body types in `src/data/carsData.ts`.
- Extend `src/data/carsData.test.js` to verify category mapping, available-only filtering, and that **All** preserves inventory order.

## Verification
- Run the inventory tests with Bun.
- In the running site, select every filter and confirm the displayed vehicles and counts.
- Confirm **All** restores the original order, a filtered card still opens its popup, and the controls work at phone and desktop widths.
