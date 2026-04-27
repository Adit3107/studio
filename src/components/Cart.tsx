"use client"

import { useCart } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { ShoppingBag, X, CheckCircle2 } from 'lucide-react';
import { addBooking } from '@/lib/data-service';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function Cart() {
  const { items, removeFromCart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  if (items.length === 0) return null;

  const total = items.reduce((sum, item) => sum + item.price, 0);

  const handleBook = async () => {
    setLoading(true);
    try {
      await addBooking(items);
      clearCart();
      toast({
        title: "Booking Confirmed!",
        description: "Your slots have been successfully reserved. Redirecting to profile...",
      });
      setTimeout(() => router.push('/profile'), 1500);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Booking Failed",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-[400px] z-50 animate-in slide-in-from-bottom-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-primary/20 overflow-hidden">
        <div className="bg-primary p-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            <h3 className="font-bold">Your Selection ({items.length})</h3>
          </div>
          <button onClick={clearCart} className="hover:bg-white/20 rounded-full p-1 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        
        <div className="max-h-[300px] overflow-y-auto p-4 space-y-3">
          {items.map((item, idx) => (
            <div key={`${item.sportId}-${item.date}-${item.startTime}`} className="flex justify-between items-start text-sm border-b pb-3 last:border-0">
              <div>
                <p className="font-bold">{item.venueName} - {item.sportName}</p>
                <p className="text-muted-foreground">{item.date} • {item.startTime} - {item.endTime}</p>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-bold text-primary">₹{item.price}</span>
                <button 
                  onClick={() => removeFromCart(item.venueId, item.sportId, item.date, item.startTime)}
                  className="text-xs text-destructive hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 bg-slate-50 border-t">
          <div className="flex justify-between items-center mb-4">
            <span className="text-slate-600 font-medium">Grand Total</span>
            <span className="text-2xl font-black text-primary">₹{total}</span>
          </div>
          <Button 
            className="w-full h-12 text-lg font-bold" 
            disabled={loading}
            onClick={handleBook}
          >
            {loading ? "Processing..." : "Confirm Booking"}
          </Button>
          <p className="text-center text-[10px] text-muted-foreground mt-2">
            By clicking confirm, you agree to our booking policy.
          </p>
        </div>
      </div>
    </div>
  );
}
