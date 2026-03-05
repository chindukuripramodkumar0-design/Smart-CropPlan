import { useState } from "react";
import { useLocation } from "wouter";
import { useLogin, useRegister, useAuth } from "@/hooks/use-auth";
import { Leaf } from "lucide-react";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [, setLocation] = useLocation();
  const { data: user } = useAuth();
  
  const login = useLogin();
  const register = useRegister();

  if (user) {
    setLocation("/dashboard");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      if (isLogin) {
        await login.mutateAsync({
          username: data.username as string,
          password: data.password as string,
        });
      } else {
        await register.mutateAsync({
          username: data.username as string,
          password: data.password as string,
          name: data.name as string,
          location: data.location as string,
          landSize: Number(data.landSize),
          waterAvailability: Number(data.waterAvailability),
          laborAvailability: Number(data.laborAvailability),
        });
      }
      setLocation("/dashboard");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="glass-card w-full max-w-md p-8 sm:p-10 rounded-[2.5rem] relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-secondary/20 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col items-center mb-8">
          <div className="bg-primary/10 p-3 rounded-2xl mb-4">
            <Leaf className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl font-display font-bold text-center">
            {isLogin ? "Welcome Back" : "Join the Community"}
          </h2>
          <p className="text-muted-foreground mt-2 text-center">
            {isLogin ? "Enter your details to access your dashboard." : "Set up your farm profile to start optimizing."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-4">
          {!isLogin && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-foreground/80 pl-1">Full Name</label>
                <input required name="name" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" placeholder="John Doe" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-foreground/80 pl-1">Location / State</label>
                <input required name="location" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" placeholder="Punjab, India" />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-foreground/80 pl-1">Land Size (Acres)</label>
                  <input required name="landSize" type="number" step="0.1" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" placeholder="5.5" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-foreground/80 pl-1">Water Avail. (%)</label>
                  <input required name="waterAvailability" type="number" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" placeholder="80" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-foreground/80 pl-1">Labor Availability (Workers)</label>
                <input required name="laborAvailability" type="number" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" placeholder="4" />
              </div>
            </>
          )}

          <div className="flex flex-col gap-1.5 mt-2">
            <label className="text-sm font-semibold text-foreground/80 pl-1">Username</label>
            <input required name="username" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" placeholder="farmer123" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-foreground/80 pl-1">Password</label>
            <input required name="password" type="password" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" placeholder="••••••••" />
          </div>

          <button
            disabled={login.isPending || register.isPending}
            type="submit"
            className="mt-6 w-full px-6 py-4 rounded-xl font-bold text-white bg-primary shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {login.isPending || register.isPending ? "Please wait..." : (isLogin ? "Sign In" : "Create Account")}
          </button>
        </form>

        <div className="relative z-10 mt-8 text-center border-t border-black/5 pt-6">
          <p className="text-muted-foreground">
            {isLogin ? "New to Smart Crop Planner?" : "Already have an account?"}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 font-bold text-primary hover:underline focus:outline-none"
            >
              {isLogin ? "Create an account" : "Sign in instead"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
