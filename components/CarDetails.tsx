import React, { useState } from 'react';
import { Car } from '../types';
import { ArrowLeft, CheckCircle, MapPin, Phone, ShieldCheck, Heart, Share2, Calendar, Gauge, Fuel, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

interface CarDetailsProps {
  car: Car;
  onBack: () => void;
  onToggleFavorite: (id: string) => void;
  isFavorite: boolean;
}

const CarDetails: React.FC<CarDetailsProps> = ({ car, onBack, onToggleFavorite, isFavorite }) => {
  const [activeImg, setActiveImg] = useState(car.images[0]);
  const [inquirySent, setInquirySent] = useState(false);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
    // In real app, call API
  };

  return (
    <div className="animate-fade-in pb-12">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-500 hover:text-slate-800 mb-6 transition-colors"
      >
        <ArrowLeft size={20} className="mr-2" /> Back to Search
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Images & Specs */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Gallery */}
          <div className="bg-white rounded-2xl p-1 shadow-sm border border-slate-200 overflow-hidden">
            <div className="aspect-video w-full bg-slate-100 relative mb-2 rounded-xl overflow-hidden">
               <img src={activeImg} alt={car.model} className="w-full h-full object-cover" />
               {car.isFeatured && (
                 <div className="absolute top-4 left-4 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                   Featured
                 </div>
               )}
            </div>
            {car.images.length > 0 && (
              <div className="flex gap-2 px-1 pb-1 overflow-x-auto">
                {car.images.map((img, i) => (
                  <button 
                    key={i} 
                    onClick={() => setActiveImg(img)}
                    className={`w-24 h-16 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${activeImg === img ? 'border-blue-600 opacity-100' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Key Specs Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                <Calendar className="text-blue-500 mb-2" size={24} />
                <span className="text-xs text-slate-500 uppercase">Year</span>
                <span className="font-bold text-slate-800">{car.year}</span>
             </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                <Gauge className="text-blue-500 mb-2" size={24} />
                <span className="text-xs text-slate-500 uppercase">Mileage</span>
                <span className="font-bold text-slate-800">{car.mileage.toLocaleString()} km</span>
             </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                <Fuel className="text-blue-500 mb-2" size={24} />
                <span className="text-xs text-slate-500 uppercase">Fuel</span>
                <span className="font-bold text-slate-800">{car.fuelType}</span>
             </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                <div className="text-blue-500 mb-2 font-bold text-xl">{car.hp}</div>
                <span className="text-xs text-slate-500 uppercase">Horsepower</span>
                <span className="font-bold text-slate-800">HP</span>
             </div>
          </div>

          {/* Description & Equipment */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Vehicle Description</h2>
            <p className="text-slate-600 leading-relaxed mb-8">{car.description}</p>
            
            <h3 className="text-lg font-bold text-slate-900 mb-4">Features & Equipment</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {car.features.map((feature, i) => (
                <div key={i} className="flex items-center text-slate-700 bg-slate-50 p-2 rounded">
                  <CheckCircle size={16} className="text-green-500 mr-2" />
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Price & Contact */}
        <div className="space-y-6">
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
             <div className="flex justify-between items-start mb-2">
                <div>
                   <h1 className="text-2xl font-bold text-slate-900">{car.make} {car.model}</h1>
                   <div className="text-slate-500 text-sm mt-1">{car.condition} • {car.transmission}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => onToggleFavorite(car.id)} className={`p-2 rounded-full ${isFavorite ? 'text-red-500 bg-red-50' : 'text-slate-400 bg-slate-100 hover:bg-slate-200'}`}>
                    <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
                  </button>
                  <button className="p-2 rounded-full text-slate-400 bg-slate-100 hover:bg-slate-200">
                    <Share2 size={20} />
                  </button>
                </div>
             </div>

             <div className="text-4xl font-extrabold text-slate-900 my-6">
               €{car.price.toLocaleString()}
             </div>

             {/* Company Info */}
             <div className="border-t border-b border-slate-100 py-4 mb-6">
                <div className="flex items-center mb-2">
                   <div className="font-bold text-slate-900 mr-2">{COMPANY_INFO.name}</div>
                   <ShieldCheck size={16} className="text-blue-500" />
                </div>
                <div className="flex items-center text-slate-500 text-sm mb-1">
                   <MapPin size={14} className="mr-1" /> {COMPANY_INFO.location}
                </div>
                <div className="flex items-center text-amber-500 text-sm">
                   {'★'.repeat(5)} 
                   <span className="text-slate-400 ml-1">({COMPANY_INFO.reviewsCount} verified reviews)</span>
                </div>
             </div>

             <div className="space-y-3">
               <button className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors flex justify-center items-center">
                  <Phone size={18} className="mr-2" /> {COMPANY_INFO.phone}
               </button>
               <button className="w-full bg-white border border-slate-300 text-slate-700 font-semibold py-3 rounded-lg hover:bg-slate-50 transition-colors flex justify-center items-center">
                  <Mail size={18} className="mr-2" /> {COMPANY_INFO.email}
               </button>
               
               {inquirySent ? (
                 <div className="bg-green-100 text-green-700 p-4 rounded-lg text-center font-medium">
                   Request Sent Successfully!
                 </div>
               ) : (
                 <form onSubmit={handleInquiry} className="space-y-3 mt-4 pt-4 border-t border-slate-100">
                    <div className="text-sm font-semibold text-slate-800">Send an inquiry</div>
                    <input required type="text" placeholder="Your Name" className="w-full border p-2 rounded text-sm" />
                    <input required type="email" placeholder="Your Email" className="w-full border p-2 rounded text-sm" />
                    <textarea rows={3} placeholder="I am interested in this car..." className="w-full border p-2 rounded text-sm"></textarea>
                    <button type="submit" className="w-full bg-slate-900 text-white font-semibold py-3 rounded-lg hover:bg-slate-800 transition-colors">
                      Send Email Inquiry
                    </button>
                 </form>
               )}
             </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default CarDetails;