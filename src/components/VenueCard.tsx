import Link from 'next/link';
import { Star, MapPin, ChevronRight } from 'lucide-react';
import { Venue } from '@/lib/data-service';
import { Badge } from '@/components/ui/badge';

export default function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Link href={`/venues/${venue.id}`} className="group block">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm border hover:shadow-md transition-all">
        <div className="relative aspect-video">
          <img 
            src={venue.imageUrl} 
            alt={venue.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-bold">{venue.rating}</span>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{venue.name}</h3>
          <div className="flex items-center gap-1 text-muted-foreground mt-1 text-sm">
            <MapPin className="w-3 h-3" />
            {venue.location}
          </div>
          
          <div className="mt-4 flex flex-wrap gap-2">
            {venue.sports.map(sport => (
              <Badge key={sport.id} variant="secondary" className="font-normal">
                {sport.name}
              </Badge>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t flex items-center justify-between text-primary font-semibold text-sm">
            <span>Book Now</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
