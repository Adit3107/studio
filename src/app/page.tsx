import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Trophy, Calendar, Users, MapPin, Zap } from 'lucide-react';

export default function Home() {
  const sports = [
    { name: 'Cricket', icon: '🏏', color: 'bg-orange-500' },
    { name: 'Football', icon: '⚽', color: 'bg-green-600' },
    { name: 'Badminton', icon: '🏸', color: 'bg-blue-500' },
    { name: 'Swimming', icon: '🏊', color: 'bg-cyan-500' },
  ];

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-hero-pattern">
        <div className="absolute inset-0 bg-black/40 z-0"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 space-y-6">
          <Badge className="bg-accent text-white hover:bg-accent px-4 py-1.5 rounded-full mb-4">
            #1 Sports App in Pune
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
            Stop Searching.<br /><span className="text-accent">Start Playing.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Instant booking for Pune's best sports venues. Select your sport, find a slot, and get the game on!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link href="/venues">
              <Button size="lg" className="h-14 px-10 text-lg font-bold rounded-xl w-full sm:w-auto shadow-lg shadow-primary/20">
                Book a Slot
              </Button>
            </Link>
            <Link href="/venues">
              <Button variant="outline" size="lg" className="h-14 px-10 text-lg font-bold rounded-xl w-full sm:w-auto bg-white/10 text-white border-white/20 backdrop-blur-md hover:bg-white/20">
                Browse Venues
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Sports */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Choose Your Sport</h2>
          <Link href="/venues" className="text-primary font-bold hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {sports.map((sport) => (
            <Link key={sport.name} href={`/venues?sport=${sport.name.toLowerCase()}`} className="group">
              <div className="bg-white rounded-2xl p-8 border shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 text-center space-y-4">
                <div className={`w-20 h-20 mx-auto rounded-3xl ${sport.color} flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform`}>
                  {sport.icon}
                </div>
                <h3 className="text-xl font-black tracking-tight">{sport.name}</h3>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Available Now</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 border-y">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold">Instant Confirmation</h3>
            <p className="text-muted-foreground">No more waiting for calls. Book and get instant confirmation for your slots.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold">Top Pune Venues</h3>
            <p className="text-muted-foreground">We handpick only the highest rated venues across Baner, Kharadi, and more.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-600">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold">Join Community</h3>
            <p className="text-muted-foreground">Find playing partners and local tournaments directly through the platform.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

const Badge = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", className)}>
    {children}
  </div>
);

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
