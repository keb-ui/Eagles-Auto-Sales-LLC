import { describe, expect, test } from "bun:test";
import { cars, filterAvailableCars, inventoryFilters } from "./carsData";

describe("Available inventory type filters", () => {
  test("All retains every available vehicle in its current order", () => {
    expect(filterAvailableCars("All").map(car => car.id)).toEqual(cars.filter(car => car.status !== "sold").map(car => car.id));
  });
  test("Cars includes sedans, hatchbacks and minivans", () => {
    expect(filterAvailableCars("Cars").map(car => car.id)).toEqual([34, 32, 31, 29, 26, 19, 20, 21, 23, 7]);
  });
  test("Trucks includes all available pickups in order", () => {
    expect(filterAvailableCars("Trucks").map(car => car.id)).toEqual([38, 8]);
  });
  test("SUVs includes all available SUVs in order", () => {
    expect(filterAvailableCars("SUVs").map(car => car.id)).toEqual([36, 27, 24, 12, 39, 40]);
  });
  test("sold vehicles never appear in any filter or its count", () => {
    for (const filter of inventoryFilters) {
      expect(filterAvailableCars(filter).some(car => car.status === "sold")).toBe(false);
    }
    expect(filterAvailableCars("Cars").some(car => car.id === 25)).toBe(false);
    expect(filterAvailableCars("Trucks").some(car => car.id === 35)).toBe(false);
    expect(filterAvailableCars("Cars").some(car => car.id === 22)).toBe(false);
    expect(filterAvailableCars("Trucks").some(car => car.id === 37)).toBe(false);
  });
});

describe("2007 Nissan Titan supplied details", () => {
  test("the 2007 Titan is first in available inventory", () => {
    expect(cars.filter(car => car.status !== "sold")[0]?.id).toBe(38);
  });
  for (const expected of [
    { id: 38, year: 2007, make: "Nissan", model: "Titan", engineType: "5.6L V8", transmission: "5-Speed Automatic" },
  ]) {
    test(`${expected.year} ${expected.make} ${expected.model} retains the supplied price, mileage and specifications`, () => {
      expect(cars.find(car => car.id === expected.id)).toMatchObject({ ...expected, status: "available", price: 5500, mileage: 248751, driveType: "4WD", fuelType: "Gasoline", paintColor: "Red", interiorColor: "Tan" });
    });
  }
  test("orders exterior photos before seats and the odometer", () => {
    const truck = cars.find(car => car.id === 38);
    expect(truck.images.map(url => url.split('/').pop())).toEqual([
      "2007-titan-6.png", "2007-titan-1.webp", "2007-titan-7.webp", "2007-titan-9.png", "2007-titan-2.webp", "2007-titan-8.webp", "2007-titan-3.png", "2007-titan-4.png", "2007-titan-5.png",
    ]);
    expect(truck.image).toBe(truck.images[0]);
  });
});

describe("2003 Toyota Tundra supplied details", () => {
  const truck = () => cars.find(car => car.id === 37);
  test("retains the supplied mileage", () => {
    expect(truck()?.mileage).toBe(262056);
  });
  test("lists the confirmed engine, transmission and drivetrain", () => {
    expect(truck()).toMatchObject({ engineType: "4.7L V8", transmission: "4-Speed Automatic", driveType: "4WD", fuelType: "Gasoline" });
  });
  test("retains the supplied exterior and interior colors", () => {
    expect(truck()).toMatchObject({ paintColor: "Black", interiorColor: "Brown" });
  });
  test("lists Access Cab and Limited trim at the supplied $5,000 price", () => {
    expect(truck()?.features).toContain("Access Cab");
    expect(truck()?.features).toContain("Limited Trim");
    expect(truck()?.price).toBe(5000);
    expect(truck()?.status).toBe("sold");
  });
  test("keeps the sold Tundra out of available inventory", () => {
    expect(filterAvailableCars("All").some(car => car.id === 37)).toBe(false);
  });
  test("uses ten photos with the exterior first and odometer last", () => {
    expect(truck()?.images).toHaveLength(10);
    expect(truck()?.image).toBe(truck()?.images[0]);
    expect(truck()?.image).not.toBe("/placeholder.svg");
    expect(truck()?.images.map(url => url.split('/').pop())).toEqual(
      Array.from({ length: 10 }, (_, index) => `2003-tundra-${index + 1}.png`)
    );
  });
});

describe("November inventory additions", () => {
  const listings = [
    { year: 2005, make: "Toyota", model: "Corolla CE", price: 4880, mileage: 168830, paintColor: "Blue", interiorColor: "Beige", condition: "Not provided", status: "sold" },
    { year: 2004, make: "Toyota", model: "Corolla LE", price: 4675, mileage: 123534, paintColor: "White", interiorColor: "Beige", condition: "2.8", status: "available" },
    { year: 2015, make: "Chevrolet", model: "Silverado 1500 LT", price: 6935, mileage: 155177, paintColor: "Green", interiorColor: "Black", condition: "2.4", status: "sold" },
    { year: 2007, make: "Honda", model: "CR-V LX", price: 5805, mileage: 157725, paintColor: "Green", interiorColor: "Beige", condition: "3.5", status: "available" },
  ];

  for (const listing of listings) {
    const findCar = () => cars.find(car => car.year === listing.year && car.make === listing.make && car.model === listing.model);
    test(`${listing.year} ${listing.model} has the exact listed price`, () => {
      expect(findCar()?.price).toBe(listing.price);
    });
    test(`${listing.year} ${listing.model} retains the supplied details`, () => {
      expect(findCar()).toMatchObject(listing);
    });
    test(`${listing.year} ${listing.model} is ${listing.status}`, () => {
      expect(findCar()?.status).toBe(listing.status);
    });
  }
});

describe("Vehicles sold since listing", () => {
  const sold = [
    { id: 25, year: 2016, make: "Honda", model: "Odyssey LX" },
    { id: 35, year: 2015, make: "Chevrolet", model: "Silverado 1500 LT" },
    { id: 33, year: 2005, make: "Toyota", model: "Corolla CE" },
    { id: 28, year: 2020, make: "Toyota", model: "Corolla SE" },
    { id: 22, year: 2013, make: "Hyundai", model: "Elantra" },
    { id: 37, year: 2003, make: "Toyota", model: "Tundra" },
  ];
  for (const vehicle of sold) {
    test(`${vehicle.year} ${vehicle.make} ${vehicle.model} shows as sold`, () => {
      expect(cars.find(car => car.id === vehicle.id)?.status).toBe("sold");
    });
  }
});

describe("Researched specifications", () => {
  const specs = [
    { id: 33, engineType: "1.8L 4-Cylinder", transmission: "4-Speed Auto / 5-Speed Manual (confirm)", fuelType: "Gasoline", fuelEconomy: "26/35 MPG auto; 28/37 manual (city/hwy)" },
    { id: 34, engineType: "1.8L 4-Cylinder", transmission: "4-Speed Auto / 5-Speed Manual (confirm)", fuelType: "Gasoline", fuelEconomy: "25/34 MPG auto; 28/36 manual (city/hwy)" },
    { id: 35, engineType: "5.3L V8", transmission: "6-Speed Automatic", fuelType: "Gasoline / E85 Flex Fuel", fuelEconomy: "16 city / 22 highway MPG (gasoline)", driveType: "4WD" },
    { id: 36, engineType: "2.4L 4-Cylinder", transmission: "5-Speed Automatic", fuelType: "Gasoline", fuelEconomy: "19 city / 26 highway MPG", driveType: "4WD" },
  ];
  for (const expected of specs) {
    test(`vehicle ${expected.id} shows researched specs without guessing its configuration`, () => {
      expect(cars.find(car => car.id === expected.id)).toMatchObject(expected);
    });
  }
});

describe("Supplied vehicle VINs", () => {
  for (const [id, vin] of [[33, "1NXBR32E15Z526769"], [34, "1NXBR38E34Z234577"], [35, "1GCVKREC5FZ244254"], [36, "5J6RE48387L017694"]]) {
    test(`vehicle ${id} retains VIN ${vin}`, () => {
      expect(cars.find(car => car.id === id)?.description).toContain(`VIN: ${vin}.`);
    });
  }
});

describe("CR-V LX approved features", () => {
  const features = ["JVC Touch-Screen Stereo", "Dual-Zone Climate Control", "Automatic Transmission", "4-Wheel Drive", "Fold-Down Rear Seats"];
  test("vehicle 36 lists the features confirmed from its photos", () => {
    expect(cars.find(car => car.id === 36)?.features).toEqual(features);
  });
});
describe("2006 4Runner and 2010 Highlander coming soon listings", () => {
  const listings = [
    { id: 39, year: 2006, make: "Toyota", model: "4Runner" },
    { id: 40, year: 2010, make: "Toyota", model: "Highlander" },
  ];
  for (const listing of listings) {
    const findCar = () => cars.find(car => car.id === listing.id);
    test(`${listing.year} ${listing.make} ${listing.model} is available with price and mileage pending`, () => {
      expect(findCar()).toMatchObject({ ...listing, price: null, mileage: null, status: "available", bodyType: "SUV" });
    });
    test(`${listing.year} ${listing.make} ${listing.model} says details are coming soon`, () => {
      expect(findCar()?.description).toContain("coming soon");
    });
  }
  test("both new SUVs appear at the end of the SUVs filter", () => {
    expect(filterAvailableCars("SUVs").map(car => car.id)).toEqual([36, 27, 24, 12, 39, 40]);
  });
});
