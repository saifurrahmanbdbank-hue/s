import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Car, FuelType } from '../types';
import { Plus, Trash2, Edit, Sparkles, DollarSign, AlertCircle } from 'lucide-react';
import { generateListingDescription, estimateCarValue } from '../services/geminiService';

interface AdminDashboardProps {
  cars: Car[];
  onAddCar: (car: Car) => void;
  onDeleteCar: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ cars, onAddCar, onDeleteCar }) => {
  const [newCarMake, setNewCarMake] = useState('');
  const [newCarModel, setNewCarModel] = useState('');
  const [newCarYear, setNewCarYear] = useState(2024);
  const [newCarPrice, setNewCarPrice] = useState(0);
  const [generatedDesc, setGeneratedDesc] = useState('');
  const [valuation, setValuation] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Mock Analytics Data - In a real app this would come from the DB
  const data = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 2000 },
    { name: 'Apr', sales: 2780 },
    { name: 'May', sales: 1890 },
    { name: 'Jun', sales: 2390 },
  ];

  const fuelData = [
    { name: 'Petrol', value: cars.filter(c => c.fuelType === FuelType.PETROL).length },
    { name: 'Diesel', value: cars.filter(c => c.fuelType === FuelType.DIESEL).length },
    { name: 'Hybrid', value: cars.filter(c => c.fuelType === FuelType.HYBRID).length },
    { name: 'Electric', value: cars.filter(c => c.fuelType === FuelType.ELECTRIC).length },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  const handleGenerateDescription = async () => {
    setIsGenerating(true);
    const desc = await generateListingDescription(newCarMake, newCarModel, newCarYear, ['Navigation', 'Leather', 'Sunroof']);
    setGeneratedDesc(desc);
    setIsGenerating(false);
  };

  const handleValuation = async () => {
     setIsGenerating(true);
     const val = await estimateCarValue(newCarMake, newCarModel, newCarYear, 50000); // Mock mileage
     setValuation(val);
     setIsGenerating(false);
  }

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Inventory Manager</h1>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-4 text-slate-700">Sales Overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                  cursor={{fill: '#f1f5f9'}}
                />
                <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-4 text-slate-700">Inventory by Fuel Type</h3>
          <div className="h-64">
             {cars.length === 0 ? (
               <div className="flex flex-col items-center justify-center h-full text-slate-400">
                 <AlertCircle size={32} className="mb-2 opacity-50"/>
                 <p>No inventory data available</p>
               </div>
             ) : (
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fuelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {fuelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
             )}
          </div>
          {cars.length > 0 && (
            <div className="flex justify-center gap-4 text-sm text-slate-500 mt-2">
               {fuelData.map((d, i) => (
                 <div key={i} className="flex items-center gap-1">
                   <span className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></span>
                   {d.name} ({d.value})
                 </div>
               ))}
            </div>
          )}
        </div>
      </div>

      {/* Add New Listing (Simplified) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-8">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
           <Plus size={20} className="text-blue-600"/> Add Quick Listing
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
           <input placeholder="Make (e.g. Audi)" className="border p-2 rounded" value={newCarMake} onChange={e => setNewCarMake(e.target.value)} />
           <input placeholder="Model" className="border p-2 rounded" value={newCarModel} onChange={e => setNewCarModel(e.target.value)} />
           <input type="number" placeholder="Year" className="border p-2 rounded" value={newCarYear} onChange={e => setNewCarYear(Number(e.target.value))} />
           <input type="number" placeholder="Price" className="border p-2 rounded" value={newCarPrice} onChange={e => setNewCarPrice(Number(e.target.value))} />
        </div>
        
        <div className="flex flex-wrap gap-4 items-center">
          <button 
             onClick={handleGenerateDescription}
             disabled={isGenerating || !newCarMake}
             className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
          >
             <Sparkles size={16} /> {isGenerating ? 'AI Thinking...' : 'AI Write Description'}
          </button>
           <button 
             onClick={handleValuation}
             disabled={isGenerating || !newCarMake}
             className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
          >
             <DollarSign size={16} /> {isGenerating ? 'Analyzing...' : 'AI Value Estimate'}
          </button>
        </div>

        {valuation && (
          <div className="mt-4 p-3 bg-green-50 text-green-800 rounded border border-green-200 text-sm">
             <strong>Estimated Value:</strong> {valuation}
          </div>
        )}

        <div className="mt-4">
           <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
           <textarea 
             className="w-full border p-2 rounded h-24 text-sm" 
             value={generatedDesc} 
             onChange={e => setGeneratedDesc(e.target.value)}
             placeholder="Enter or generate description..."
           />
        </div>
      </div>

      {/* Listings Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-600 text-sm uppercase tracking-wider">
              <th className="p-4 font-semibold">Vehicle</th>
              <th className="p-4 font-semibold">Price</th>
              <th className="p-4 font-semibold">Year</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {cars.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-8 text-center text-slate-400">
                  No listings found. Add a car to get started.
                </td>
              </tr>
            ) : (
              cars.map(car => (
                <tr key={car.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className="font-medium text-slate-900">{car.make} {car.model}</div>
                    <div className="text-xs text-slate-500">{car.vin}</div>
                  </td>
                  <td className="p-4 text-slate-700">€{car.price.toLocaleString()}</td>
                  <td className="p-4 text-slate-700">{car.year}</td>
                  <td className="p-4 text-right">
                    <button className="text-blue-600 hover:text-blue-800 mr-3"><Edit size={18} /></button>
                    <button onClick={() => onDeleteCar(car.id)} className="text-red-500 hover:text-red-700"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;