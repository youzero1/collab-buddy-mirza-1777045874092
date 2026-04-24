'use client';

import { useState, useEffect } from 'react';
import { Car } from '@/types';
import CarCard from '@/components/CarCard';
import FilterBar from '@/components/FilterBar';

export default function CarGrid() {
  const [cars, setCars] = useState<Car[]>([]);
  const [filtered, setFiltered] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFuel, setSelectedFuel] = useState('All');
  const [selectedTransmission, setSelectedTransmission] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    fetch('/api/cars')
      .then((res) => res.json())
      .then((data: Car[]) => {
        setCars(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...cars];

    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(
        (car) =>
          car.make.toLowerCase().includes(lower) ||
          car.model.toLowerCase().includes(lower) ||
          String(car.year).includes(lower)
      );
    }

    if (selectedFuel !== 'All') {
      result = result.filter((car) => car.fuelType === selectedFuel);
    }

    if (selectedTransmission !== 'All') {
      result = result.filter((car) => car.transmission === selectedTransmission);
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'year-desc') {
      result.sort((a, b) => b.year - a.year);
    } else if (sortBy === 'mileage-asc') {
      result.sort((a, b) => a.mileage - b.mileage);
    }

    setFiltered(result);
  }, [cars, searchTerm, selectedFuel, selectedTransmission, sortBy]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Available Cars</h2>
        <p className="text-gray-500">Browse our current selection of quality vehicles</p>
      </div>

      <FilterBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedFuel={selectedFuel}
        setSelectedFuel={setSelectedFuel}
        selectedTransmission={selectedTransmission}
        setSelectedTransmission={setSelectedTransmission}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md animate-pulse">
              <div className="h-52 bg-gray-200" />
              <div className="p-5 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-8 bg-gray-200 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🚗</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No cars found</h3>
          <p className="text-gray-500">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <>
          <p className="text-gray-500 mt-4 mb-6 text-sm">{filtered.length} car{filtered.length !== 1 ? 's' : ''} found</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
