import { useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { Plane, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sampleFlights, seats } from "@/data/flights";
import Navbar from "@/components/Navbar";
import { useToast } from "@/hooks/use-toast";

const BookingPage = () => {
  const { flightId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const flight = sampleFlights.find(f => f.id === flightId);
  const [name, setName] = useState("");
  const [seat, setSeat] = useState("");
  const date = params.get("date") || new Date().toISOString().split("T")[0];

  if (!flight) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground text-lg">Flight not found.</p>
          <Button variant="outline" className="mt-4" onClick={() => navigate("/")}>Go Home</Button>
        </div>
      </div>
    );
  }

  const handleConfirm = () => {
    if (!name.trim()) { toast({ title: "Error", description: "Please enter passenger name", variant: "destructive" }); return; }
    if (!seat) { toast({ title: "Error", description: "Please select a seat", variant: "destructive" }); return; }
    const bookingData = { flight, passengerName: name, seat, date, totalFare: flight.price };
    navigate("/payment", { state: bookingData });
  };

  // Get already booked seats
  const bookings = JSON.parse(localStorage.getItem("airline_bookings") || "[]");
  const bookedSeats = bookings.filter((b: any) => b.flight.id === flightId).map((b: any) => b.seat);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="airline-gradient py-10">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-primary-foreground">Complete Your Booking</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Flight Summary */}
        <div className="bg-card border border-border rounded-xl p-6 mb-6 animate-fade-in">
          <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Plane className="h-5 w-5 text-primary" />Flight Details</h2>
          <div className="flex items-center gap-4 mb-3">
            <div className="text-center">
              <div className="text-xl font-bold text-foreground">{flight.departureTime}</div>
              <div className="text-sm text-muted-foreground">{flight.fromCode} · {flight.from}</div>
            </div>
            <div className="flex-1 flex items-center justify-center"><ArrowRight className="h-5 w-5 text-primary" /></div>
            <div className="text-center">
              <div className="text-xl font-bold text-foreground">{flight.arrivalTime}</div>
              <div className="text-sm text-muted-foreground">{flight.toCode} · {flight.to}</div>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">{flight.airline} · {flight.flightNumber} · {flight.duration} · {date}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Passenger */}
          <div className="bg-card border border-border rounded-xl p-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2"><User className="h-5 w-5 text-primary" />Passenger Details</h2>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                <Input value={name} onChange={e => setName(e.target.value)} placeholder="Enter passenger name" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Travel Date</label>
                <Input value={date} readOnly className="mt-1 bg-muted" />
              </div>
            </div>
          </div>

          {/* Seat Selection */}
          <div className="bg-card border border-border rounded-xl p-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="font-semibold text-foreground mb-4">Select Your Seat</h2>
            <div className="grid grid-cols-6 gap-2">
              {seats.map(s => {
                const booked = bookedSeats.includes(s);
                const selected = seat === s;
                return (
                  <button key={s} disabled={booked} onClick={() => setSeat(s)}
                    className={`h-9 rounded text-xs font-medium transition-colors ${
                      booked ? "bg-muted text-muted-foreground cursor-not-allowed" :
                      selected ? "bg-primary text-primary-foreground" :
                      "bg-secondary text-secondary-foreground hover:bg-primary/20"
                    }`}>
                    {s}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-secondary border border-border" /> Available</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-primary" /> Selected</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-muted" /> Booked</span>
            </div>
          </div>
        </div>

        {/* Total */}
        <div className="bg-card border border-border rounded-xl p-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <div>
            <div className="text-sm text-muted-foreground">Total Fare</div>
            <div className="text-3xl font-bold text-primary">₹{flight.price.toLocaleString()}</div>
          </div>
          <Button onClick={handleConfirm} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8">
            Proceed to Payment
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
