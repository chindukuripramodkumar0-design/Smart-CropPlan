import { useSessions } from "@/hooks/use-planner";
import { format } from "date-fns";
import { History as HistoryIcon, TrendingUp, IndianRupee, Sprout } from "lucide-react";

export default function History() {
  const { data: sessions, isLoading } = useSessions();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!sessions || sessions.length === 0) {
    return (
      <div className="text-center py-20 glass-card rounded-[2rem] max-w-3xl mx-auto">
        <HistoryIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h2 className="text-2xl font-bold mb-2">No History Yet</h2>
        <p className="text-muted-foreground">Run some optimizations on the dashboard and save them to see them here.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Optimization History</h1>
        <p className="text-muted-foreground mt-1">Review your past crop plans and their expected outcomes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map((session) => (
          <div key={session.id} className="glass-card p-6 rounded-[2rem] flex flex-col">
            <div className="flex justify-between items-start mb-4 pb-4 border-b border-black/5">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2.5 rounded-xl">
                  <Sprout className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-xl">{session.cropName}</h3>
                  <p className="text-xs text-muted-foreground">{format(new Date(session.date), "MMM d, yyyy")}</p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-bold ${session.roi > 20 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                {session.roi.toFixed(1)}% ROI
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-6 flex-1">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Yield Base</p>
                <p className="font-medium text-foreground">{session.yield} T/Acre</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Land Used</p>
                <p className="font-medium text-foreground">{session.landUsed} Acres</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Cultivation Cost</p>
                <p className="font-medium text-foreground flex items-center"><IndianRupee className="w-3 h-3"/>{session.costOfCultivation}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Future Price</p>
                <p className="font-medium text-foreground flex items-center"><IndianRupee className="w-3 h-3"/>{session.futurePrice}</p>
              </div>
            </div>

            <div className="bg-primary/5 p-4 rounded-xl flex items-center justify-between border border-primary/10">
              <span className="font-semibold text-primary">Est. Net Profit</span>
              <span className="font-bold text-lg text-primary flex items-center">
                <IndianRupee className="w-4 h-4"/>
                {session.netProfit.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
