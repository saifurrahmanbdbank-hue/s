import React from 'react';
import { FilterState, FuelType } from '../types';
import { CAR_BRANDS } from '../constants';

interface FilterSidebarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resultCount: number;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, setFilters, resultCount }) => {
  const handleChange = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <aside className="w-full md:w-64 bg-white p-5 rounded-lg shadow-sm h-fit sticky top-20 border border-slate-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-bold text-lg text-slate-800">Filters</h2>
        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">{resultCount} cars</span>
      </div>

      {/* Make */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Make</label>
        <select 
          className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          value={filters.make}
          onChange={(e) => handleChange('make', e.target.value)}
        >
          <option value="">All Makes</option>
          {CAR_BRANDS.map((brand) => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Price (€)</label>
        <div className="flex gap-2 items-center">
          <input 
            type="number" 
            placeholder="Min"
            className="w-full p-2 border border-slate-300 rounded-md text-sm"
            value={filters.minPrice || ''}
            onChange={(e) => handleChange('minPrice', Number(e.target.value))}
          />
          <span className="text-slate-400">-</span>
          <input 
            type="number" 
            placeholder="Max"
            className="w-full p-2 border border-slate-300 rounded-md text-sm"
            value={filters.maxPrice || ''}
            onChange={(e) => handleChange('maxPrice', Number(e.target.value))}
          />
        </div>
      </div>

      {/* Year Range */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Year</label>
        <div className="flex gap-2 items-center">
          <input 
            type="number" 
            placeholder="From"
            className="w-full p-2 border border-slate-300 rounded-md text-sm"
            value={filters.minYear || ''}
            onChange={(e) => handleChange('minYear', Number(e.target.value))}
          />
          <span className="text-slate-400">-</span>
          <input 
            type="number" 
            placeholder="To"
            className="w-full p-2 border border-slate-300 rounded-md text-sm"
            value={filters.maxYear || ''}
            onChange={(e) => handleChange('maxYear', Number(e.target.value))}
          />
        </div>
      </div>

      {/* Fuel Type */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Fuel Type</label>
        <div className="space-y-2">
          {Object.values(FuelType).map(fuel => (
            <label key={fuel} className="flex items-center space-x-2 cursor-pointer">
              <input 
                type="radio" 
                name="fuel"
                checked={filters.fuelType === fuel}
                onChange={() => handleChange('fuelType', fuel)}
                className="text-blue-600 focus:ring-blue-500 h-4 w-4"
              />
              <span className="text-sm text-slate-600">{fuel}</span>
            </label>
          ))}
          <label className="flex items-center space-x-2 cursor-pointer">
              <input 
                type="radio" 
                name="fuel"
                checked={filters.fuelType === ''}
                onChange={() => handleChange('fuelType', '')}
                className="text-blue-600 focus:ring-blue-500 h-4 w-4"
              />
              <span className="text-sm text-slate-600">Any</span>
            </label>
        </div>
      </div>

      <button 
        onClick={() => setFilters({ make: '', minPrice: 0, maxPrice: 0, minYear: 0, maxYear: 0, fuelType: '' })}
        className="w-full py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded transition-colors"
      >
        Reset Filters
      </button>
    </aside>
  );
};

export default FilterSidebar;