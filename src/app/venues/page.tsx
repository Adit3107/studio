"use client"

import { useState, useMemo } from 'react';
import { getVenues, Venue } from '@/lib/data-service';
import VenueCard from '@/components/VenueCard';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Trophy } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export default function VenuesPage() {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const searchParams = useSearchParams();
  const sportFilter = searchParams.get('sport');

  useEffect(() => {
    getVenues().then(setVenues);
  }, []);

  const filteredVenues = useMemo(() => {
    return venues.filter(venue => {
      const matchesSearch = venue.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           venue.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSport = sportFilter ? venue.sports.some(s => s.name.toLowerCase() === sportFilter.toLowerCase()) : true;
      return matchesSearch && matchesSport;
    });
  }, [venues, searchTerm, sportFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight text-slate-900">Find Your Arena</h1>
          <p className="text-muted-foreground">Showing {filteredVenues.length} top-rated venues in Pune</p>
        </div>
        
        <div className="relative w-full md:w-[400px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input 
            placeholder="Search venue or locality..." 
            className="pl-10 h-12 rounded-xl" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {sportFilter && (
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            <span className="font-medium">Filtered by: <span className="font-bold capitalize">{sportFilter}</span></span>
          </div>
          <button 
            onClick={() => window.history.replaceState(null, '', '/venues')} 
            className="text-sm text-primary font-bold hover:underline"
          >
            Clear Filter
          </button>
        </div>
      )}

      {filteredVenues.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVenues.map(venue => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <MapPin className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold">No Venues Found</h3>
          <p className="text-muted-foreground">Try searching with a different term or clear filters.</p>
        </div>
      )}
    </div>
  );
}
