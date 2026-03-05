import { useSchemes } from "@/hooks/use-schemes";
import { ShieldCheck, ArrowRight, BookOpen, AlertCircle } from "lucide-react";

export default function Schemes() {
  const { data: schemes, isLoading } = useSchemes();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Government Schemes</h1>
        <p className="text-muted-foreground mt-1">Discover subsidies and relief funds available in your region.</p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
           <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : schemes?.length === 0 ? (
        <div className="glass-card p-12 rounded-[2rem] text-center max-w-3xl mx-auto">
          <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h2 className="text-2xl font-bold mb-2">No Schemes Found</h2>
          <p className="text-muted-foreground">We couldn't load the schemes at this moment. Please check back later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schemes?.map((scheme) => (
            <div key={scheme.id} className="glass-card p-8 rounded-[2rem] flex flex-col group relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out" />
              
              <div className="flex items-start gap-4 mb-4 relative z-10">
                <div className="bg-blue-50 text-blue-600 p-3 rounded-2xl shrink-0 shadow-sm border border-blue-100">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <div className="inline-block px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-wider mb-2">
                    {scheme.state}
                  </div>
                  <h3 className="font-display font-bold text-xl leading-tight">{scheme.name}</h3>
                </div>
              </div>

              <div className="relative z-10 mt-2 mb-6">
                <p className="text-foreground/80 line-clamp-3">{scheme.description}</p>
              </div>

              <div className="flex flex-col gap-3 relative z-10 mb-6 bg-white/50 p-4 rounded-xl border border-white">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-0.5">Eligibility</span>
                    <span className="text-sm font-medium">{scheme.eligibility}</span>
                  </div>
                </div>
                <div className="h-px bg-black/5 w-full" />
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-0.5">Key Benefits</span>
                    <span className="text-sm font-medium">{scheme.benefits}</span>
                  </div>
                </div>
              </div>

              <button className="relative z-10 mt-auto w-full py-3 rounded-xl border-2 border-primary/20 text-primary font-bold hover:bg-primary hover:text-white hover:border-primary transition-all flex items-center justify-center gap-2">
                Apply Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
