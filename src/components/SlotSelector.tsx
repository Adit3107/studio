"use client"

import { useState } from 'react';
import { format, addDays } from 'date-fns';
import { cn } from '@/lib/utils';
import { useCart } from '@/lib/store';
import { calculatePrice } from '@/lib/pricing-utils';
import { Sport, isSlotBooked } from '@/lib/data-service';

interface SlotSelectorProps {
  venueId: string;
  venueName: string;
  sport: Sport;
}

export default function SlotSelector({ venueId, venueName, sport }: SlotSelectorProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { addToCart, removeFromCart, isItemSelected } = useCart();
  
  const dates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));
  const timeSlots = Array.from({ length: 18 }, (_, i) => {
    const hour = i + 6;
    return `${hour.toString().padStart(2, '0')}:00`;
  });

  const handleSlotClick = (time: string, price: number) => {
    const dateStr = selectedDate.toISOString().split('T')[0];
    if (isItemSelected(venueId, sport.id, dateStr, time)) {
      removeFromCart(venueId, sport.id, dateStr, time);
    } else {
      const endHour = parseInt(time.split(':')[0]) + 1;
      const endTime = `${endHour.toString().padStart(2, '0')}:00`;
      addToCart({
        venueId,
        venueName,
        sportId: sport.id,
        sportName: sport.name,
        date: dateStr,
        startTime: time,
        endTime,
        price
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {dates.map((date) => {
          const isActive = format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
          return (
            <button
              key={date.toISOString()}
              onClick={() => setSelectedDate(date)}
              className={cn(
                "flex-shrink-0 w-20 py-3 rounded-xl border flex flex-col items-center transition-all",
                isActive ? "bg-primary border-primary text-white" : "bg-white border-border text-foreground hover:bg-slate-50"
              )}
            >
              <span className="text-[10px] uppercase font-bold opacity-70">{format(date, 'EEE')}</span>
              <span className="text-xl font-extrabold">{format(date, 'dd')}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {timeSlots.map((time) => {
          const dateStr = selectedDate.toISOString().split('T')[0];
          const booked = isSlotBooked(venueId, sport.id, dateStr, time);
          const selected = isItemSelected(venueId, sport.id, dateStr, time);
          const price = calculatePrice(sport.prices, selectedDate, time);

          return (
            <button
              key={time}
              disabled={booked}
              onClick={() => handleSlotClick(time, price)}
              className={cn(
                "py-3 rounded-lg border text-sm font-semibold transition-all relative",
                booked ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed" :
                selected ? "bg-accent border-accent text-white" :
                "bg-white border-border hover:border-primary text-foreground"
              )}
            >
              {time}
              {!booked && (
                <div className={cn(
                  "text-[9px] mt-0.5",
                  selected ? "text-white/80" : "text-primary font-bold"
                )}>
                  ₹{price}
                </div>
              )}
              {booked && <div className="text-[9px] opacity-60">Full</div>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
