import { Link } from "wouter";
import { ArrowRight, Sprout, TrendingUp, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <div className="w-full max-w-5xl mx-auto py-16 md:py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-8 border border-primary/20">
          <Sprout className="w-4 h-4" />
          <span>Empowering Modern Agriculture</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6 leading-tight">
          Plan Your Crops.<br />
          <span className="text-gradient">Maximize Your Profit.</span>
        </h1>
        
        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          Make data-driven decisions for your farm. Analyze ROI, check future prices, and connect directly with buyers through our unified marketplace.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/auth" 
            className="px-8 py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-primary to-[#388E3C] text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1 hover:from-[#2E7D32] hover:to-primary transition-all duration-300 w-full sm:w-auto"
          >
            Start Planning Now
          </Link>
          <Link 
            href="/community" 
            className="px-8 py-4 rounded-xl font-bold text-lg bg-white/60 backdrop-blur-sm border-2 border-white text-secondary hover:bg-white hover:border-white hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            View Community <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Feature grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mt-12 mb-20">
        <div className="glass-card p-8 rounded-3xl">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
            <TrendingUp className="w-7 h-7 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3">ROI Optimization</h3>
          <p className="text-muted-foreground">Calculate potential profits instantly based on current market trends, seed costs, and historical yield data.</p>
        </div>

        <div className="glass-card p-8 rounded-3xl">
          <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6">
            <Store className="w-7 h-7 text-secondary" />
          </div>
          <h3 className="text-xl font-bold mb-3">Direct Marketplace</h3>
          <p className="text-muted-foreground">Bypass the middlemen. List your harvest directly and connect with verified bulk buyers and local consumers.</p>
        </div>

        <div className="glass-card p-8 rounded-3xl">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6">
            <ShieldCheck className="w-7 h-7 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold mb-3">Gov Schemes</h3>
          <p className="text-muted-foreground">Stay updated with the latest government subsidies, relief funds, and eligibility criteria tailored to you.</p>
        </div>
      </div>
    </div>
  );
}

// Importing Store locally to fix the missing import in the Home component
import { Store } from "lucide-react";
