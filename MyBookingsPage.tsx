import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plane, Ticket, Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Booking } from "@/data/flights";
import Navbar from "@/components/Navbar";
import { useToast } from "@/hooks/use-toast";

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("airline_bookings") || "[]");
    setBookings(data);
  }, []);

  const cancel = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    localStorage.setItem("airline_bookings", JSON.stringify(updated));
    toast({ title: "Booking Cancelled", description: `Booking ${id} has been cancelled.` });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="airline-gradient py-10">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-primary-foreground">My Bookings</h1>
          <p className="text-primary-foreground/70">{bookings.length} booking(s)</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {bookings.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <Ticket className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg mb-2">No bookings yet</p>
            <p className="text-sm text-muted-foreground mb-6">Search and book a flight to get started!</p>
            <Button onClick={() => navigate("/")} className="bg-primary text-primary-foreground">Search Flights</Button>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b, i) => (
              <div key={b.id} className="bg-card border border-border rounded-xl overflow-hidden animate-fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="airline-gradient px-5 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-primary-foreground text-sm font-medium">
                    <Plane className="h-4 w-4" />{b.flight.airline} · {b.flight.flightNumber}
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    b.paymentStatus === "paid" ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
                  }`}>
                    {b.paymentStatus.toUpperCase()}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-4 mb-4">
                    <div>
                      <div className="text-lg font-bold text-foreground">{b.flight.departureTime}</div>
                      <div className="text-sm text-muted-foreground">{b.flight.fromCode}</div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-lg font-bold text-foreground">{b.flight.arrivalTime}</div>
                      <div className="text-sm text-muted-foreground">{b.flight.toCode}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                    <div><span className="text-muted-foreground">Booking ID</span><p className="font-medium text-foreground">{b.id}</p></div>
                    <div><span className="text-muted-foreground">Passenger</span><p className="font-medium text-foreground">{b.passengerName}</p></div>
                    <div><span className="text-muted-foreground">Seat</span><p className="font-medium text-foreground">{b.seat}</p></div>
                    <div><span className="text-muted-foreground">Date</span><p className="font-medium text-foreground">{b.date}</p></div>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <Button variant="outline" size="sm" onClick={() => cancel(b.id)} className="text-destructive border-destructive/30 hover:bg-destructive/10">
                      <Trash2 className="h-4 w-4 mr-1" />Cancel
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

export default MyBookingsPage;
