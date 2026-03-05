import { useState } from "react";
import { useMarketplace, useCreateListing } from "@/hooks/use-marketplace";
import { useAuth } from "@/hooks/use-auth";
import { Store, Plus, Package, IndianRupee, MapPin } from "lucide-react";
import { format } from "date-fns";

export default function Marketplace() {
  const { data: user } = useAuth();
  const { data: listings, isLoading } = useMarketplace();
  const createListing = useCreateListing();
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await createListing.mutateAsync({
      cropName: formData.get("cropName") as string,
      quantity: Number(formData.get("quantity")),
      expectedPrice: Number(formData.get("expectedPrice")),
      imageUrl: formData.get("imageUrl") as string || null,
    });
    setIsDialogOpen(false);
  };

  return (
    <div className="flex flex-col gap-8 relative">
      <div className="flex justify-between items-end flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Farmer Marketplace</h1>
          <p className="text-muted-foreground mt-1">Connect directly with buyers and skip the middlemen.</p>
        </div>
        <button 
          onClick={() => setIsDialogOpen(true)}
          className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
        >
          <Plus className="w-5 h-5" /> List Your Crop
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
           <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {listings?.map((item) => (
            <div key={item.id} className="glass-card overflow-hidden rounded-[2rem] flex flex-col group cursor-pointer">
              <div className="h-48 bg-primary/10 relative overflow-hidden">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.cropName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center opacity-40 group-hover:scale-105 transition-transform duration-500">
                    <Store className="w-16 h-16 text-primary" />
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                  {item.status.toUpperCase()}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display font-bold text-xl mb-1">{item.cropName}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
                  <MapPin className="w-3.5 h-3.5" /> Direct from Farm
                </div>
                
                <div className="mt-auto flex justify-between items-end">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Quantity</p>
                    <p className="font-medium flex items-center gap-1.5"><Package className="w-4 h-4 text-secondary"/> {item.quantity} Tonnes</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Price</p>
                    <p className="font-bold text-lg text-primary flex items-center justify-end"><IndianRupee className="w-4 h-4"/> {item.expectedPrice}/T</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-black/5 text-xs text-muted-foreground">
                  Listed on {format(new Date(item.createdAt), "MMM d, yyyy")}
                </div>
              </div>
            </div>
          ))}
          {listings?.length === 0 && (
             <div className="col-span-full py-20 text-center">
               <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-30" />
               <h3 className="text-xl font-bold text-foreground">No active listings</h3>
               <p className="text-muted-foreground mt-2">Be the first to list your crop on the marketplace!</p>
             </div>
          )}
        </div>
      )}

      {/* CREATE LISTING MODAL - using simple conditional rendering to avoid external deps */}
      {isDialogOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-[2.5rem] w-full max-w-md shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <h2 className="text-2xl font-bold mb-6">Create New Listing</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold pl-1">Crop Name</label>
                <input required name="cropName" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="e.g. Organic Potatoes" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold pl-1">Quantity (Tonnes)</label>
                  <input required name="quantity" type="number" step="0.1" className="w-full px-4 py-3 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="10" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold pl-1">Expected Price (₹)</label>
                  <input required name="expectedPrice" type="number" className="w-full px-4 py-3 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="25000" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5 mb-2">
                <label className="text-sm font-semibold pl-1">Image URL (Optional)</label>
                <input name="imageUrl" className="w-full px-4 py-3 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="https://..." />
              </div>
              <div className="flex gap-3 mt-4">
                <button 
                  type="button" 
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1 py-3 rounded-xl font-bold text-muted-foreground bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={createListing.isPending}
                  className="flex-1 py-3 rounded-xl font-bold text-white bg-primary shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  {createListing.isPending ? "Posting..." : "Post Listing"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
