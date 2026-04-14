import { useSearchParams, useNavigate } from "react-router-dom";
import { Plane, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sampleFlights } from "@/data/flights";
import Navbar from "@/components/Navbar";

const FlightsPage = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const from = params.get("from") || "";
  const to = params.get("to") || "";

  const filtered = sampleFlights.filter(f => {
    if (from && to) return f.from.toLowerCase() === from.toLowerCase() && f.to.toLowerCase() === to.toLowerCase();
    if (from) return f.from.toLowerCase() === from.toLowerCase();
    if (to) return f.to.toLowerCase() === to.toLowerCase();
    return true;
  });

  const book = (flightId: string) => {
    navigate(`/booking/${flightId}?date=${params.get("departure") || ""}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="airline-gradient py-10">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground">
            {from && to ? `${from} → ${to}` : "Available Flights"}
          </h1>
          <p className="text-primary-foreground/70 mt-1">{filtered.length} flights found</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Plane className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No flights found for this route.</p>
            <Button variant="outline" className="mt-4" onClick={() => navigate("/")}>Search Again</Button>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((f, i) => (
              <div key={f.id} className="bg-card border border-border rounded-xl p-5 hover:shadow-lg transition-shadow animate-fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Plane className="h-4 w-4 text-primary" />
                      <span className="font-medium text-foreground">{f.airline}</span>
                      <span>•</span>
                      <span>{f.flightNumber}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div>
                        <div className="text-2xl font-bold text-foreground">{f.departureTime}</div>
                        <div className="text-sm text-muted-foreground">{f.fromCode}</div>
                      </div>
                      <div className="flex-1 flex flex-col items-center">
                        <div className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" />{f.duration}</div>
                        <div className="w-full h-px bg-border relative my-1">
                          <ArrowRight className="h-4 w-4 text-primary absolute right-0 top-1/2 -translate-y-1/2" />
                        </div>
                        <div className="text-xs text-muted-foreground">{f.stops === 0 ? "Non-stop" : `${f.stops} stop`}</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-foreground">{f.arrivalTime}</div>
                        <div className="text-sm text-muted-foreground">{f.toCode}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 min-w-[120px]">
                    <div className="text-2xl font-bold text-primary">₹{f.price.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">per person</div>
                    <Button onClick={() => book(f.id)} className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6">
                      Book Now
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FlightsPage;
