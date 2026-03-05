import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAuth, useLogout } from "@/hooks/use-auth";
import { Leaf, LayoutDashboard, History, Store, ScrollText, Users, LifeBuoy, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/history", label: "History", icon: History },
  { path: "/marketplace", label: "Marketplace", icon: Store },
  { path: "/schemes", label: "Schemes", icon: ScrollText },
  { path: "/community", label: "Community", icon: Users },
  { path: "/support", label: "Support", icon: LifeBuoy },
];

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { data: user } = useAuth();
  const logout = useLogout();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col relative">
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="bg-gradient-to-br from-primary to-primary/80 p-2.5 rounded-xl shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all duration-300 transform group-hover:scale-105">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-foreground">
                Smart Crop Planner
              </span>
            </Link>

            {/* Desktop Nav */}
            {user && (
              <nav className="hidden lg:flex items-center gap-1 bg-white/50 p-1.5 rounded-2xl border border-white/60 shadow-inner">
                {navItems.map((item) => {
                  const isActive = location === item.path;
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`
                        px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-all duration-200
                        ${isActive 
                          ? "bg-primary text-white shadow-md shadow-primary/20" 
                          : "text-muted-foreground hover:bg-white/60 hover:text-foreground"
                        }
                      `}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            )}

            <div className="flex items-center gap-4">
              {user ? (
                <div className="hidden sm:flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-bold text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.location}</p>
                  </div>
                  <button
                    onClick={() => logout.mutate()}
                    className="p-2.5 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                    title="Log out"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="hidden sm:flex gap-3">
                  <Link href="/auth" className="px-6 py-2.5 rounded-xl font-medium text-primary bg-primary/10 hover:bg-primary/20 transition-colors">
                    Login
                  </Link>
                </div>
              )}

              {/* Mobile menu button */}
              {user && (
                <button 
                  className="lg:hidden p-2 rounded-xl bg-white/50 border border-white/60 text-foreground"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && user && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden bg-white/90 backdrop-blur-xl border-b border-white/40"
            >
              <nav className="flex flex-col p-4 gap-2">
                {navItems.map((item) => {
                  const isActive = location === item.path;
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`
                        p-3 rounded-xl flex items-center gap-3 text-base font-medium
                        ${isActive 
                          ? "bg-primary text-white" 
                          : "text-muted-foreground hover:bg-white/60"
                        }
                      `}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </Link>
                  );
                })}
                <button
                  onClick={() => {
                    logout.mutate();
                    setMobileMenuOpen(false);
                  }}
                  className="p-3 rounded-xl flex items-center gap-3 text-base font-medium text-destructive hover:bg-destructive/10 mt-2"
                >
                  <LogOut className="w-5 h-5" />
                  Log Out
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          key={location}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>

      <footer className="mt-auto border-t border-black/5 bg-white/30 backdrop-blur-sm py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            <Leaf className="w-4 h-4 text-primary" />
            &copy; {new Date().getFullYear()} Smart Crop Planner. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
