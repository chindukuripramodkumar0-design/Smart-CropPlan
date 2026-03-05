import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useOptimize, useCreateSession } from "@/hooks/use-planner";
import { Calculator, Save, AlertCircle, ArrowRight, IndianRupee, Plus, Trash2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export default function Dashboard() {
  const { data: user } = useAuth();
  const optimize = useOptimize();
  const createSession = useCreateSession();

  const [crops, setCrops] = useState([
    { id: Math.random(), cropName: "", yield: 0, presentPrice: 0, futurePrice: 0, costOfCultivation: 0, landUsed: 0 }
  ]);

  if (!user) return <div className="p-8 text-center">Please login to access dashboard.</div>;

  const handleAddCrop = () => {
    setCrops([...crops, { id: Math.random(), cropName: "", yield: 0, presentPrice: 0, futurePrice: 0, costOfCultivation: 0, landUsed: 0 }]);
  };

  const handleRemoveCrop = (id: number) => {
    if (crops.length > 1) {
      setCrops(crops.filter(c => c.id !== id));
    }
  };

  const handleUpdateCrop = (id: number, field: string, value: string | number) => {
    setCrops(crops.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const totalLandUsed = crops.reduce((sum, c) => sum + Number(c.landUsed), 0);
    if (totalLandUsed > user.landSize) {
      alert(`Total land used (${totalLandUsed} acres) exceeds your available land (${user.landSize} acres)`);
      return;
    }
    optimize.mutate({ crops });
  };

  const handleSaveSession = () => {
    if (!optimize.data) return;
    createSession.mutate({
      cropData: JSON.stringify(crops),
      totalNetProfit: optimize.data.totalNetProfit,
      totalRoi: optimize.data.totalRoi,
      totalNpv: optimize.data.totalNpv,
    });
  };

  const COLORS = ['#2E7D32', '#6D4C41', '#E6C229', '#1B5E20', '#A1887F', '#F4D03F'];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold">Multi-Crop Optimization Planner</h1>
          <p className="text-muted-foreground mt-1">Plan and optimize multiple crops across your land.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* INPUT FORM */}
        <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-[2rem] overflow-y-auto max-h-[800px]">
          <div className="flex items-center justify-between mb-6 pb-6 border-b border-black/5">
            <div className="flex items-center gap-3">
              <Calculator className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-bold">Crop Parameters</h2>
            </div>
            <button 
              onClick={handleAddCrop}
              className="flex items-center gap-1 text-sm font-bold text-primary hover:bg-primary/10 px-3 py-2 rounded-lg transition-all"
            >
              <Plus className="w-4 h-4" /> Add Crop
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            {crops.map((crop, index) => (
              <div key={crop.id} className="p-4 rounded-2xl bg-primary/5 border border-primary/10 relative">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-primary">Crop #{index + 1}</h3>
                  {crops.length > 1 && (
                    <button type="button" onClick={() => handleRemoveCrop(crop.id)} className="text-destructive hover:bg-destructive/10 p-2 rounded-lg transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold pl-1">Crop Name</label>
                    <input required value={crop.cropName} onChange={(e) => handleUpdateCrop(crop.id, "cropName", e.target.value)} className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="e.g. Wheat" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-semibold pl-1">Yield (T/Acre)</label>
                      <input required type="number" step="0.1" value={crop.yield || ""} onChange={(e) => handleUpdateCrop(crop.id, "yield", Number(e.target.value))} className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-semibold pl-1">Land (Acres)</label>
                      <input required type="number" step="0.1" value={crop.landUsed || ""} onChange={(e) => handleUpdateCrop(crop.id, "landUsed", Number(e.target.value))} className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-semibold pl-1">Now (₹/T)</label>
                      <input required type="number" value={crop.presentPrice || ""} onChange={(e) => handleUpdateCrop(crop.id, "presentPrice", Number(e.target.value))} className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-semibold pl-1">Exp (₹/T)</label>
                      <input required type="number" value={crop.futurePrice || ""} onChange={(e) => handleUpdateCrop(crop.id, "futurePrice", Number(e.target.value))} className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold pl-1">Total Cost (₹)</label>
                    <input required type="number" value={crop.costOfCultivation || ""} onChange={(e) => handleUpdateCrop(crop.id, "costOfCultivation", Number(e.target.value))} className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" />
                  </div>
                </div>
              </div>
            ))}

            <button
              type="submit"
              disabled={optimize.isPending}
              className="mt-4 flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl font-bold text-white bg-primary shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all duration-200"
            >
              {optimize.isPending ? "Calculating..." : "Run Multi-Crop Optimization"} <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* RESULTS AREA */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {!optimize.data ? (
            <div className="glass-card flex-1 min-h-[400px] rounded-[2rem] flex flex-col items-center justify-center text-muted-foreground p-10 border-dashed border-2 border-primary/20 bg-primary/5">
              <AlertCircle className="w-16 h-16 mb-4 opacity-50" />
              <p className="text-lg">Add your crops and run optimization to see total projected income.</p>
            </div>
          ) : (
            <>
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="glass-card p-6 rounded-[2rem] border-l-4 border-l-primary flex flex-col justify-center">
                  <p className="text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wider">Total Net Profit</p>
                  <p className="text-2xl font-display font-bold flex items-center gap-1">
                    <IndianRupee className="w-5 h-5 text-primary" />
                    {optimize.data.totalNetProfit.toLocaleString()}
                  </p>
                </div>
                <div className="glass-card p-6 rounded-[2rem] border-l-4 border-l-secondary flex flex-col justify-center">
                  <p className="text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wider">Avg ROI (%)</p>
                  <p className="text-2xl font-display font-bold text-secondary">
                    {optimize.data.totalRoi.toFixed(2)}%
                  </p>
                </div>
                <div className="glass-card p-6 rounded-[2rem] bg-gradient-to-br from-primary to-[#1B5E20] text-white flex flex-col justify-center shadow-lg shadow-primary/30">
                  <p className="text-sm font-medium text-white/80 mb-1 uppercase tracking-wider">Total NPV</p>
                  <p className="text-2xl font-display font-bold flex items-center gap-1">
                    <IndianRupee className="w-5 h-5" />
                    {optimize.data.totalNpv.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 gap-6">
                <div className="glass-card p-6 rounded-[2rem] h-[400px] flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold">Crop Profit Comparison</h3>
                    <button 
                      onClick={handleSaveSession}
                      disabled={createSession.isPending}
                      className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-semibold hover:bg-primary/20 transition-colors flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      {createSession.isPending ? "Saving..." : "Save Session"}
                    </button>
                  </div>
                  <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={optimize.data.results}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ccc" />
                        <XAxis dataKey="cropName" axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 12}} dy={10} />
                        <YAxis tickFormatter={(val) => `₹${val/1000}k`} axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 12}} />
                        <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} formatter={(val: number) => [`₹${val.toLocaleString()}`, 'Net Profit']} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)'}} />
                        <Bar dataKey="netProfit" radius={[6, 6, 0, 0]}>
                          {
                            optimize.data.results.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))
                          }
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="glass-card p-6 rounded-[2rem] h-[400px] flex flex-col">
                  <h3 className="text-lg font-bold mb-6">Land Allocation (%)</h3>
                  <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={crops.map(c => ({ name: c.cropName || "Unnamed", value: c.landUsed }))}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                        >
                          {crops.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(val: number) => `${val} Acres`} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)'}} />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
