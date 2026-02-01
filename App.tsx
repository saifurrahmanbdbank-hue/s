import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_CARS, DICTIONARY, APP_NAME, COMPANY_INFO } from './constants';
import { Car, FilterState, ViewState } from './types';
import { Search, Globe, User, Heart } from 'lucide-react';
import CarCard from './components/CarCard';
import FilterSidebar from './components/FilterSidebar';
import CarDetails from './components/CarDetails';
import GeminiAssistant from './components/GeminiAssistant';

// Component: Header
const Header = ({ lang, setLang, setView, favoriteCount, view }: any) => {
  const t = DICTIONARY;
  return (
    <header className="bg-slate-900 text-white sticky top-0 z-40 shadow-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div 
            className="text-2xl font-extrabold tracking-tight cursor-pointer bg-gradient-to-r from-blue-400 to-amber-400 bg-clip-text text-transparent"
            onClick={() => setView('HOME')}
          >
            {APP_NAME}
          </div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <button onClick={() => setView('HOME')} className={`hover:text-blue-400 transition-colors ${view === 'HOME' ? 'text-blue-400' : 'text-slate-300'}`}>Inventory</button>
            <button className="text-slate-300 hover:text-blue-400 transition-colors">Services</button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => setView('FAVORITES')} className="relative p-2 hover:bg-slate-800 rounded-full transition-colors">
            <Heart size={20} className={view === 'FAVORITES' ? 'text-red-500 fill-current' : 'text-white'} />
            {favoriteCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {favoriteCount}
              </span>
            )}
          </button>
          
          <div className="h-6 w-px bg-slate-700 mx-2"></div>
          
          <button onClick={() => setLang(lang === 'en' ? 'de' : 'en')} className="text-sm font-semibold hover:text-blue-400 flex items-center gap-1">
            <Globe size={16} /> {lang.toUpperCase()}
          </button>
        </div>
      </div>
    </header>
  );
};

// Component: Hero (Simple)
const Hero = () => (
  <div className="bg-blue-900 py-12 px-4 text-center text-white bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center bg-no-repeat relative">
    <div className="absolute inset-0 bg-slate-900/70"></div>
    <div className="relative z-10 max-w-3xl mx-auto">
       <h1 className="text-4xl md:text-5xl font-bold mb-4">The Premium Collection</h1>
       <p className="text-xl text-slate-300 mb-8">Exclusive pre-owned vehicles verified by {COMPANY_INFO.name}.</p>
    </div>
  </div>
);

// Main App
const App = () => {
  const [lang, setLang] = useState<'en' | 'de'>('en');
  const [view, setView] = useState<ViewState>('HOME');
  const [cars, setCars] = useState<Car[]>(MOCK_CARS);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  
  // Filter State
  const [filters, setFilters] = useState<FilterState>({
    make: '',
    minPrice: 0,
    maxPrice: 0,
    minYear: 0,
    maxYear: 0,
    fuelType: '',
  });

  // Filter Logic
  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      if (view === 'FAVORITES') return favorites.includes(car.id);
      
      const matchesMake = !filters.make || car.make === filters.make;
      const matchesPrice = (!filters.minPrice || car.price >= filters.minPrice) && 
                           (!filters.maxPrice || car.price <= filters.maxPrice);
      const matchesYear = (!filters.minYear || car.year >= filters.minYear) && 
                          (!filters.maxYear || car.year <= filters.maxYear);
      const matchesFuel = !filters.fuelType || car.fuelType === filters.fuelType;
      
      return matchesMake && matchesPrice && matchesYear && matchesFuel;
    });
  }, [cars, filters, view, favorites]);

  const handleToggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const handleCarClick = (car: Car) => {
    setSelectedCar(car);
    setView('DETAILS');
  };

  // Render Views
  const renderContent = () => {
    if (view === 'DETAILS' && selectedCar) {
      return (
        <div className="container mx-auto px-4 py-8">
          <CarDetails 
             car={selectedCar} 
             onBack={() => setView('HOME')} 
             onToggleFavorite={handleToggleFavorite}
             isFavorite={favorites.includes(selectedCar.id)}
          />
        </div>
      );
    }

    return (
      <>
        {view === 'HOME' && <Hero />}
        <div className="container mx-auto px-4 py-8">
           <div className="flex flex-col md:flex-row gap-8">
              {view === 'HOME' && (
                 <FilterSidebar 
                   filters={filters} 
                   setFilters={setFilters} 
                   resultCount={filteredCars.length} 
                 />
              )}
              
              <div className="flex-1">
                {view === 'FAVORITES' && <h1 className="text-3xl font-bold mb-6">Your Favorites</h1>}
                
                {filteredCars.length === 0 ? (
                  <div className="text-center py-20 bg-white rounded-lg border border-slate-200">
                    <div className="text-slate-400 text-lg mb-4">No cars currently in stock matching your criteria.</div>
                    {cars.length === 0 && (
                      <div className="text-amber-600 font-medium mb-4">Our inventory is currently being updated. Please check back soon.</div>
                    )}
                    <button onClick={() => setFilters({ make: '', minPrice: 0, maxPrice: 0, minYear: 0, maxYear: 0, fuelType: '' })} className="mt-4 text-blue-600 font-medium">Clear Filters</button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredCars.map(car => (
                      <CarCard 
                        key={car.id} 
                        car={car} 
                        isFavorite={favorites.includes(car.id)}
                        onToggleFavorite={handleToggleFavorite}
                        onClick={handleCarClick}
                      />
                    ))}
                  </div>
                )}
              </div>
           </div>
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Header lang={lang} setLang={setLang} setView={setView} favoriteCount={favorites.length} view={view} />
      
      <main>
        {renderContent()}
      </main>

      <GeminiAssistant cars={cars} />

      <footer className="bg-slate-900 text-slate-400 py-12 mt-12 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-left">
              <div>
                <h4 className="text-white font-bold mb-4">{APP_NAME}</h4>
                <p className="text-sm">The world's premium marketplace for exclusive pre-owned vehicles. All vehicles verified by our experts.</p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Company</h4>
                <ul className="space-y-2 text-sm">
                  <li><button className="hover:text-white transition-colors">About Us</button></li>
                  <li><button className="hover:text-white transition-colors">Our Showroom</button></li>
                  <li><button className="hover:text-white transition-colors">Career</button></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Support</h4>
                <ul className="space-y-2 text-sm">
                  <li><button className="hover:text-white transition-colors">Contact</button></li>
                  <li><button className="hover:text-white transition-colors">Financing</button></li>
                  <li><button className="hover:text-white transition-colors">Warranty</button></li>
                </ul>
              </div>
               <div>
                <h4 className="text-white font-bold mb-4">Visit Us</h4>
                <div className="text-sm text-slate-400">
                  <p>{COMPANY_INFO.address}</p>
                  <p className="mt-2">{COMPANY_INFO.phone}</p>
                  <p className="mt-1">{COMPANY_INFO.email}</p>
                </div>
              </div>
           </div>
           <p className="text-sm">&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;