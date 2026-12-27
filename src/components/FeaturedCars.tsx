import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import CarGridCard from './CarGridCard';
import CarDetailModal from './CarDetailModal';
import { Car, filterAvailableCars, inventoryFilters, InventoryFilter } from '@/data/carsData';

const FeaturedCars = () => {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedFilter = searchParams.get('vehicleType');
  const selectedFilter: InventoryFilter = inventoryFilters.find(filter => filter === requestedFilter) ?? 'All';

  const availableCars = filterAvailableCars('All');
  const visibleCars = filterAvailableCars(selectedFilter);

  const selectFilter = (filter: InventoryFilter) => {
    setSearchParams(previous => {
      const next = new URLSearchParams(previous);
      if (filter === 'All') next.delete('vehicleType');
      else next.set('vehicleType', filter);
      return next;
    }, { preventScrollReset: true });
  };

  const handleCarClick = (car: Car) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCar(null);
  };

  return (
    <section id="featured-cars" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Current Inventory
          </h2>
          <p className="text-lg text-gray-600">
            Every car is inspected, cleaned, and ready to drive home today
          </p>
          <p className="text-sm font-semibold uppercase tracking-wide text-green-600 mt-3">
            {availableCars.length} available now
          </p>
        </div>

        <div role="group" aria-label="Filter available vehicles by type" className="mb-8 flex flex-wrap justify-center gap-3">
          {inventoryFilters.map(filter => (
            <Button
              key={filter}
              type="button"
              variant={selectedFilter === filter ? 'default' : 'outline'}
              aria-pressed={selectedFilter === filter}
              onClick={() => selectFilter(filter)}
              className="rounded-full px-5"
            >
              {filter}
              <span className="rounded-full bg-current/10 px-2 py-0.5 text-xs">{filterAvailableCars(filter).length}</span>
            </Button>
          ))}
        </div>

        <p className="sr-only" role="status">Showing {visibleCars.length} available {selectedFilter === 'All' ? 'vehicles' : selectedFilter.toLowerCase()}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCars.map((car, index) => (
            <div
              key={car.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CarGridCard
                car={car}
                onClick={() => handleCarClick(car)}
              />
            </div>
          ))}
        </div>
        {visibleCars.length === 0 && <p className="py-8 text-center text-muted-foreground">No vehicles available in this category right now.</p>}
      </div>

      <CarDetailModal
        car={selectedCar}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default FeaturedCars;
