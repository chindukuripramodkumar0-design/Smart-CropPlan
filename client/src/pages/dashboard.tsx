import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useOptimize, useCreateSession } from "@/hooks/use-planner";
import { Calculator, Save, AlertCircle, ArrowRight, IndianRupee } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export default function Dashboard() {
  const { data: user } = useAuth();
  const optimize = useOptimize();
  const createSession = useCreateSession();

  const [lastParams, setLastParams] = useState<any>(null);

  if (!user) return <div className="p-8 text-center">Please login to access dashboard.</div>;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const params = {
      cropName: formData.get("cropName") as string,
      yield: Number(formData.get("yield")),
      presentPrice: Number(formData.get("presentPrice")),
      futurePrice: Number(formData.get("futurePrice")),
      costOfCultivation: Number(formData.get("costOfCultivation")),
      landUsed: Number(formData.get("landUsed")),
    };

    setLastParams(params);
    optimize.mutate(params);
  };

  const handleSaveSession = () => {
    if (!optimize.data || !lastParams) return;
    createSession.mutate({
      ...lastParams,
      netProfit: optimize.data.netProfit,
      roi: optimize.data.roi,
      npv: optimize.data.npv,
    });
  };

  const COLORS = ['#2E7D32', '#6D4C41', '#E6C229'];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold">Crop Optimization Planner</h1>
          <p className="text-muted-foreground mt-1">Input your estimated variables to calculate potential ROI.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* INPUT FORM */}
        <div className="lg:col-span-4 glass-card p-6 sm:p-8 rounded-[2rem]">
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-black/5">
            <Calculator className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold">Parameters</h2>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold pl-1">Crop Name</label>
              <input required name="cropName" className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="e.g. Wheat, Rice" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold pl-1">Yield (Tonnes/Acre)</label>
                <input required name="yield" type="number" step="0.1" className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="2.5" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold pl-1">Land Used (Acres)</label>
                <input required name="landUsed" type="number" step="0.1" defaultValue={user.landSize} max={user.landSize} className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold pl-1">Present Price (₹/T)</label>
                <input required name="presentPrice" type="number" className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="22000" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold pl-1">Expected Price (₹/T)</label>
                <input required name="futurePrice" type="number" className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="25000" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold pl-1">Total Cost of Cultivation (₹)</label>
              <input required name="costOfCultivation" type="number" className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="15000" />
            </div>

            <button
              type="submit"
              disabled={optimize.isPending}
              className="mt-4 flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl font-bold text-white bg-primary shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all duration-200"
            >
              {optimize.isPending ? "Calculating..." : "Run Optimization"} <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* RESULTS AREA */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {!optimize.data ? (
            <div className="glass-card flex-1 min-h-[400px] rounded-[2rem] flex flex-col items-center justify-center text-muted-foreground p-10 border-dashed border-2 border-primary/20 bg-primary/5">
              <AlertCircle className="w-16 h-16 mb-4 opacity-50" />
              <p className="text-lg">Fill out the parameters and run optimization to see results.</p>
            </div>
          ) : (
            <>
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="glass-card p-6 rounded-[2rem] border-l-4 border-l-primary flex flex-col justify-center">
                  <p className="text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wider">Net Profit</p>
                  <p className="text-3xl font-display font-bold flex items-center gap-1">
                    <IndianRupee className="w-6 h-6 text-primary" />
                    {optimize.data.netProfit.toLocaleString()}
                  </p>
                </div>
                <div className="glass-card p-6 rounded-[2rem] border-l-4 border-l-secondary flex flex-col justify-center">
                  <p className="text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wider">ROI (%)</p>
                  <p className="text-3xl font-display font-bold text-secondary">
                    {optimize.data.roi.toFixed(2)}%
                  </p>
                </div>
                <div className="glass-card p-6 rounded-[2rem] bg-gradient-to-br from-primary to-[#1B5E20] text-white flex flex-col justify-center shadow-lg shadow-primary/30">
                  <p className="text-sm font-medium text-white/80 mb-1 uppercase tracking-wider">NPV</p>
                  <p className="text-3xl font-display font-bold flex items-center gap-1">
                    <IndianRupee className="w-6 h-6" />
                    {optimize.data.npv.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[400px]">
                {/* Bar Chart: Revenue Comparison */}
                <div className="glass-card p-6 rounded-[2rem] flex flex-col">
                  <h3 className="text-lg font-bold mb-6">Revenue Comparison</h3>
                  <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { name: 'Present Value', value: lastParams.yield * lastParams.landUsed * lastParams.presentPrice },
                        { name: 'Future Value', value: lastParams.yield * lastParams.landUsed * lastParams.futurePrice }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ccc" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 12}} dy={10} />
                        <YAxis tickFormatter={(val) => `₹${val/1000}k`} axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 12}} />
                        <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} formatter={(val: number) => [`₹${val.toLocaleString()}`, 'Revenue']} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)'}} />
                        <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                          {
                            [0, 1].map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))
                          }
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Pie Chart: Cost vs Profit Breakdown */}
                <div className="glass-card p-6 rounded-[2rem] flex flex-col">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-bold">Financial Breakdown</h3>
                    <button 
                      onClick={handleSaveSession}
                      disabled={createSession.isPending}
                      className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-semibold hover:bg-primary/20 transition-colors flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      {createSession.isPending ? "Saving..." : "Save to History"}
                    </button>
                  </div>
                  <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Cultivation Cost', value: lastParams.costOfCultivation },
                            { name: 'Net Profit', value: Math.max(0, optimize.data.netProfit) }
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                        >
                          <Cell fill={COLORS[1]} />
                          <Cell fill={COLORS[0]} />
                        </Pie>
                        <Tooltip formatter={(val: number) => `₹${val.toLocaleString()}`} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)'}} />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  {createSession.isSuccess && (
                     <p className="text-center text-sm text-primary font-medium mt-2">Saved to history successfully!</p>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
