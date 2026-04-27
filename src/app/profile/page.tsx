"use client"

import { useState, useEffect } from 'react';
import { getBookings, Booking } from '@/lib/data-service';
import { useAuth } from '@/lib/auth-store';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, MapPin, Trophy, UserCircle, LogIn } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ProfilePage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
      return;
    }
    getBookings().then(setBookings);
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-muted-foreground">Loading your profile...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
      <div className="flex items-center gap-6 pb-8 border-b">
        <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center text-primary">
          <UserCircle className="w-16 h-16" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900">{user.name}</h1>
          <p className="text-muted-foreground">{user.email} • Pune, Maharashtra</p>
          <div className="flex gap-4 mt-2">
            <div className="text-center">
              <span className="block text-xl font-black text-primary">{bookings.length}</span>
              <span className="text-[10px] uppercase font-bold text-muted-foreground">Bookings</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black tracking-tight">My Bookings</h2>
          {bookings.length > 0 && (
            <Link href="/venues">
              <Button variant="outline" size="sm" className="font-bold">Book More</Button>
            </Link>
          )}
        </div>
        
        {bookings.length > 0 ? (
          <div className="grid gap-4">
            {bookings.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((booking) => (
              <div key={booking.id} className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl">
                      {booking.sportName === 'Football' ? '⚽' : 
                       booking.sportName === 'Cricket' ? '🏏' : 
                       booking.sportName === 'Badminton' ? '🏸' : '🏊'}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg leading-tight">{booking.venueName}</h3>
                      <Badge variant="secondary" className="font-medium">{booking.sportName}</Badge>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      {booking.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      {booking.startTime} - {booking.endTime}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-8">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Total Paid</p>
                  <p className="text-2xl font-black text-primary">₹{booking.price}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center space-y-4 border-2 border-dashed rounded-3xl">
            <Trophy className="w-16 h-16 text-slate-200 mx-auto" />
            <h3 className="text-xl font-bold">No bookings yet</h3>
            <p className="text-muted-foreground max-w-xs mx-auto">Get your first game on! Browse venues and book a slot today.</p>
            <Link href="/venues">
              <Button className="mt-4 font-bold">Browse Venues</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
