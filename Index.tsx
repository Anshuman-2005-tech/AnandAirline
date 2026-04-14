import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Calendar, Users, Search, ArrowRight, Shield, Clock, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cities } from "@/data/flights";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import heroImg from "@/assets/hero-plane.jpg";

const Index = () => {
  const { toast } = useToast();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toISOString().split("T")[0];
    if (departure && departure < today) {
      toast({ title: "Invalid Date", description: "Departure date cannot be in the past", variant: "destructive" });
      return;
    }
    if (returnDate && returnDate < departure) {
      toast({ title: "Invalid Date", description: "Return date must be after departure", variant: "destructive" });
      return;
    }
    const params = new URLSearchParams({ from, to, departure, returnDate, passengers });
    navigate(`/flights?${params.toString()}`);
  };

  const features = [
    { icon: Shield, title: "Safe & Secure", desc: "Your bookings and payments are fully protected" },
    { icon: Clock, title: "On-Time Promise", desc: "Industry-leading punctuality across all routes" },
    { icon: CreditCard, title: "Best Prices", desc: "Lowest fares guaranteed with flexible booking" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[520px] md:h-[580px] overflow-hidden">
        <img src={heroImg} alt="Airplane flying above clouds" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy/90" />
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-4 animate-fade-in">
            Fly Beyond<br />Boundaries
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-lg mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Book your next adventure with AnandAirline. Best fares, world-class comfort, unforgettable journeys.
          </p>
        </div>
      </section>

      {/* Search Card */}
      <section className="container mx-auto px-4 -mt-20 relative z-20 mb-16">
        <div className="glass-card rounded-2xl p-6 md:p-8 max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <h2 className="text-xl font-bold text-foreground mb-5">Search Flights</h2>
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />From</label>
                <select value={from} onChange={e => setFrom(e.target.value)} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground">
                  <option value="">Select city</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />To</label>
                <select value={to} onChange={e => setTo(e.target.value)} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground">
                  <option value="">Select city</option>
                  {cities.filter(c => c !== from).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />Departure</label>
                <Input type="date" value={departure} onChange={e => setDeparture(e.target.value)} min={new Date().toISOString().split("T")[0]} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />Return</label>
                <Input type="date" value={returnDate} onChange={e => setReturnDate(e.target.value)} min={departure || new Date().toISOString().split("T")[0]} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1"><Users className="h-3.5 w-3.5" />Passengers</label>
                <select value={passengers} onChange={e => setPassengers(e.target.value)} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground">
                  {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n===1?"Passenger":"Passengers"}</option>)}
                </select>
              </div>
              <div className="flex items-end">
                <Button type="submit" className="w-full h-10 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2">
                  <Search className="h-4 w-4" />Search Flights
                </Button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {features.map((f, i) => (
            <div key={i} className="text-center p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-shadow animate-fade-in" style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Routes */}
      <section className="airline-gradient py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-primary-foreground text-center mb-10">Popular Routes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { from: "Chennai", to: "Delhi", price: "₹3,899" },
              { from: "Chennai", to: "Mumbai", price: "₹3,499" },
              { from: "Chennai", to: "Bangalore", price: "₹2,299" },
              { from: "Delhi", to: "Mumbai", price: "₹3,799" },
            ].map((r, i) => (
              <button key={i} onClick={() => { setFrom(r.from); setTo(r.to); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 rounded-xl p-5 text-left hover:bg-primary-foreground/20 transition-colors group">
                <div className="flex items-center gap-2 text-primary-foreground font-medium mb-1">
                  {r.from} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /> {r.to}
                </div>
                <div className="text-sky text-lg font-bold">{r.price}</div>
                <div className="text-primary-foreground/50 text-xs">Starting from</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026 AnandAirline. All rights reserved. | Built with ✈️
        </div>
      </footer>
    </div>
  );
};

export default Index;
