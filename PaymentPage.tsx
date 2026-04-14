import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CreditCard, Banknote, Smartphone, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import { useToast } from "@/hooks/use-toast";

type PayMethod = "card" | "upi" | "netbanking";
type Status = "idle" | "processing" | "success" | "failed";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const booking = location.state as any;

  const [method, setMethod] = useState<PayMethod>("card");
  const [status, setStatus] = useState<Status>("idle");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [upi, setUpi] = useState("");

  if (!booking) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground">No booking data. Please start from search.</p>
          <Button variant="outline" className="mt-4" onClick={() => navigate("/")}>Go Home</Button>
        </div>
      </div>
    );
  }

  const processPayment = () => {
    if (method === "card") {
      if (!card.number || !card.name || !card.expiry || !card.cvv) {
        toast({ title: "Error", description: "Please fill all card details", variant: "destructive" }); return;
      }
    }
    if (method === "upi" && !upi) {
      toast({ title: "Error", description: "Please enter UPI ID", variant: "destructive" }); return;
    }

    setStatus("processing");
    setTimeout(() => {
      const success = Math.random() > 0.15; // 85% success rate
      if (success) {
        const newBooking = {
          id: "BK" + Date.now().toString(36).toUpperCase(),
          flight: booking.flight,
          passengerName: booking.passengerName,
          seat: booking.seat,
          date: booking.date,
          paymentStatus: "paid" as const,
          bookedAt: new Date().toISOString(),
        };
        const bookings = JSON.parse(localStorage.getItem("airline_bookings") || "[]");
        bookings.push(newBooking);
        localStorage.setItem("airline_bookings", JSON.stringify(bookings));
        setStatus("success");
      } else {
        setStatus("failed");
      }
    }, 2000);
  };

  if (status === "success") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center max-w-md animate-fade-in">
          <div className="bg-card border border-border rounded-2xl p-10">
            <CheckCircle2 className="h-20 w-20 text-success mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Payment Successful!</h2>
            <p className="text-muted-foreground mb-6">Your flight has been booked successfully.</p>
            <div className="bg-secondary rounded-lg p-4 text-left text-sm space-y-1 mb-6">
              <p className="text-foreground"><strong>Route:</strong> {booking.flight.from} → {booking.flight.to}</p>
              <p className="text-foreground"><strong>Passenger:</strong> {booking.passengerName}</p>
              <p className="text-foreground"><strong>Seat:</strong> {booking.seat}</p>
              <p className="text-foreground"><strong>Amount:</strong> ₹{booking.flight.price.toLocaleString()}</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => navigate("/my-bookings")}>My Bookings</Button>
              <Button className="flex-1 bg-primary text-primary-foreground" onClick={() => navigate("/")}>Book Another</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center max-w-md animate-fade-in">
          <div className="bg-card border border-border rounded-2xl p-10">
            <XCircle className="h-20 w-20 text-destructive mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Payment Failed</h2>
            <p className="text-muted-foreground mb-6">Something went wrong. Please try again.</p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => navigate("/")}>Go Home</Button>
              <Button className="flex-1 bg-primary text-primary-foreground" onClick={() => setStatus("idle")}>Retry</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const methods: { key: PayMethod; label: string; icon: any }[] = [
    { key: "card", label: "Credit/Debit Card", icon: CreditCard },
    { key: "upi", label: "UPI", icon: Smartphone },
    { key: "netbanking", label: "Net Banking", icon: Banknote },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="airline-gradient py-10">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-primary-foreground">Payment</h1>
          <p className="text-primary-foreground/70">Total: ₹{booking.totalFare?.toLocaleString()}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Method Tabs */}
        <div className="flex gap-2 mb-6">
          {methods.map(m => (
            <button key={m.key} onClick={() => setMethod(m.key)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-colors border ${
                method === m.key ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:bg-secondary"
              }`}>
              <m.icon className="h-4 w-4" />{m.label}
            </button>
          ))}
        </div>

        <div className="bg-card border border-border rounded-xl p-6 animate-fade-in">
          {method === "card" && (
            <div className="space-y-4">
              <div><label className="text-sm font-medium text-muted-foreground">Card Number</label>
                <Input value={card.number} onChange={e => setCard(p => ({ ...p, number: e.target.value.replace(/\D/g,"").slice(0,16) }))} placeholder="1234 5678 9012 3456" className="mt-1" maxLength={16} /></div>
              <div><label className="text-sm font-medium text-muted-foreground">Card Holder Name</label>
                <Input value={card.name} onChange={e => setCard(p => ({ ...p, name: e.target.value }))} placeholder="John Doe" className="mt-1" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-muted-foreground">Expiry Date</label>
                  <Input value={card.expiry} onChange={e => setCard(p => ({ ...p, expiry: e.target.value }))} placeholder="MM/YY" className="mt-1" maxLength={5} /></div>
                <div><label className="text-sm font-medium text-muted-foreground">CVV</label>
                  <Input type="password" value={card.cvv} onChange={e => setCard(p => ({ ...p, cvv: e.target.value.replace(/\D/g,"").slice(0,4) }))} placeholder="•••" className="mt-1" maxLength={4} /></div>
              </div>
            </div>
          )}
          {method === "upi" && (
            <div><label className="text-sm font-medium text-muted-foreground">UPI ID</label>
              <Input value={upi} onChange={e => setUpi(e.target.value)} placeholder="yourname@upi" className="mt-1" /></div>
          )}
          {method === "netbanking" && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Select Bank</label>
              {["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank"].map(bank => (
                <label key={bank} className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-secondary cursor-pointer">
                  <input type="radio" name="bank" className="accent-primary" /><span className="text-sm text-foreground">{bank}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        <Button onClick={processPayment} disabled={status === "processing"} size="lg" className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12">
          {status === "processing" ? <><Loader2 className="h-5 w-5 animate-spin mr-2" />Processing...</> : `Pay ₹${booking.totalFare?.toLocaleString()}`}
        </Button>
      </div>
    </div>
  );
};

export default PaymentPage;
