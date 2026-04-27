"use client"

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getVenueById, Venue, Sport } from '@/lib/data-service';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, MapPin, History, Info, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import SlotSelector from '@/components/SlotSelector';
import PricingTable from '@/components/PricingTable';
import PricingExplanation from '@/components/PricingExplanation';
import Cart from '@/components/Cart';

export default function VenueDetailsPage() {
  const params = useParams();
  const [venue, setVenue] = useState<Venue | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      getVenueById(params.id as string).then(v => {
        setVenue(v || null);
        setLoading(false);
      });
    }
  }, [params.id]);

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center justify-center space-y-4">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="text-muted-foreground animate-pulse">Loading venue details...</p>
    </div>
  );

  if (!venue) return <div>Venue not found.</div>;

  return (
    <div className="pb-32">
      {/* Hero Header */}
      <div className="relative h-[300px] md:h-[400px]">
        <img 
          src={venue.imageUrl} 
          alt={venue.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 pb-8 text-white">
          <Link href="/venues" className="inline-flex items-center gap-1 text-white/80 hover:text-white mb-6 text-sm font-bold bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">
            <ChevronLeft className="w-4 h-4" />
            Back to Venues
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-black">{venue.name}</h1>
              <div className="flex items-center gap-4 text-sm font-medium">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {venue.location}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  {venue.rating} (500+ reviews)
                </div>
                <div className="flex items-center gap-1">
                  <History className="w-4 h-4" />
                  {venue.totalGames} Games Played
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <Tabs defaultValue={venue.sports[0]?.id} className="w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black tracking-tight">Select Sport</h2>
              <TabsList className="bg-slate-100 p-1 h-12 rounded-xl">
                {venue.sports.map(sport => (
                  <TabsTrigger 
                    key={sport.id} 
                    value={sport.id}
                    className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-primary font-bold px-6"
                  >
                    {sport.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {venue.sports.map(sport => (
              <TabsContent key={sport.id} value={sport.id} className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
                <section className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-primary" />
                      Pick a Slot
                    </h3>
                    <span className="text-sm text-muted-foreground italic">*All slots are 1 hour</span>
                  </div>
                  <SlotSelector venueId={venue.id} venueName={venue.name} sport={sport} />
                </section>

                <section className="grid md:grid-cols-2 gap-8 pt-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Info className="w-5 h-5 text-primary" />
                      Rate Card
                    </h3>
                    <PricingTable prices={sport.prices} />
                  </div>
                  <div className="space-y-4">
                     <PricingExplanation 
                      venueName={venue.name} 
                      sportName={sport.name} 
                      pricingRules={sport.prices} 
                    />
                  </div>
                </section>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        <div className="hidden lg:block">
           <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-2xl border p-6 shadow-sm">
                <h3 className="text-lg font-black mb-4">Venue Features</h3>
                <ul className="space-y-3">
                  {[
                    'Washroom & Shower',
                    'Changing Room',
                    'Drinking Water',
                    'Free Parking',
                    'Equipment Rental',
                    'CCTV Security'
                  ].map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-slate-900 rounded-2xl p-6 text-white overflow-hidden relative">
                <div className="relative z-10 space-y-4">
                  <h3 className="text-xl font-bold leading-tight">Host a Match &<br />Invite Friends</h3>
                  <p className="text-white/60 text-xs">Don't have a team? Create an open game and let others join you.</p>
                  <Button className="w-full bg-accent hover:bg-accent/90 border-none font-bold">Host Now</Button>
                </div>
                <Zap className="absolute -bottom-4 -right-4 w-24 h-24 text-white/5 rotate-12" />
              </div>
           </div>
        </div>
      </div>
      
      <Cart />
    </div>
  );
}

const Calendar = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" />
  </svg>
);
