import React from 'react';
import { Car } from '../types';
import { Heart, Fuel, Gauge, Calendar, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

interface CarCardProps {
  car: Car;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClick: (car: Car) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 group cursor-pointer flex flex-col h-full"
      onClick={() => onClick(car)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img 
          src={car.images[0]} 
          alt={`${car.make} ${car.model}`} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 z-10">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(car.id);
            }}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors"
          >
            <Heart 
              size={18} 
              className={`transition-colors ${isFavorite ? 'text-red-500 fill-red-500' : 'text-slate-500'}`} 
            />
          </button>
        </div>
        {car.isFeatured && (
          <div className="absolute top-3 left-3 bg-amber-400 text-amber-950 text-xs font-bold px-2 py-1 rounded shadow-sm">
            TOP DEAL
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900 leading-tight">{car.make} {car.model}</h3>
            <p className="text-xs text-slate-500 mt-1">{car.condition} • {car.transmission}</p>
          </div>
          <div className="text-lg font-bold text-blue-700">
            €{car.price.toLocaleString()}
          </div>
        </div>

        <div className="flex gap-2 mb-4 text-xs text-slate-600 mt-2">
          <div className="flex items-center bg-slate-50 px-2 py-1 rounded">
             <Calendar size={12} className="mr-1 text-slate-400" /> {car.year}
          </div>
          <div className="flex items-center bg-slate-50 px-2 py-1 rounded">
             <Gauge size={12} className="mr-1 text-slate-400" /> {car.mileage.toLocaleString()} km
          </div>
          <div className="flex items-center bg-slate-50 px-2 py-1 rounded">
             <Fuel size={12} className="mr-1 text-slate-400" /> {car.fuelType}
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
           <div className="flex items-center gap-1 font-medium text-slate-700">
             <ShieldCheck size={14} className="text-blue-500" />
             <span>Verified by {COMPANY_INFO.name}</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;