'use client';

import Image from 'next/image';
import { Car } from '@/types';

interface CarCardProps {
  car: Car;
}

const badgeColors: Record<string, string> = {
  'Best Seller': 'bg-yellow-400 text-yellow-900',
  'Premium': 'bg-purple-500 text-white',
  'New': 'bg-green-500 text-white',
  'Popular': 'bg-blue-500 text-white',
  'Hot Deal': 'bg-red-500 text-white',
  'Luxury': 'bg-gray-800 text-white'
};

const fuelIcons: Record<string, string> = {
  'Petrol': '⛽',
  'Hybrid': '🔋',
  'Electric': '⚡',
  'Diesel': '🛢️'
};

export default function CarCard({ car }: CarCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(car.price);

  const formattedMileage = new Intl.NumberFormat('en-US').format(car.mileage);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group flex flex-col">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={car.imageUrl}
          alt={`${car.year} ${car.make} ${car.model}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Badge */}
        {car.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold ${
              badgeColors[car.badge] || 'bg-blue-500 text-white'
            }`}
          >
            {car.badge}
          </span>
        )}
        {/* Year chip */}
        <span className="absolute top-3 right-3 bg-black/60 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
          {car.year}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              {car.make} {car.model}
            </h3>
            <p className="text-sm text-gray-500">{car.color}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-2">
          {car.description}
        </p>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 rounded-lg px-2.5 py-2">
            <span>{fuelIcons[car.fuelType] || '⛽'}</span>
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 rounded-lg px-2.5 py-2">
            <span>⚙️</span>
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 rounded-lg px-2.5 py-2 col-span-2">
            <span>🛣️</span>
            <span>{formattedMileage} miles</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <div className="text-2xl font-bold text-blue-600">{formattedPrice}</div>
            <div className="text-xs text-gray-400">Drive away price</div>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
