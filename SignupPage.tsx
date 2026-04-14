import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plane, User, Mail, Phone, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const SignupPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const navigate = useNavigate();
  const { toast } = useToast();

  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      toast({ title: "Error", description: "Please fill required fields", variant: "destructive" });
      return;
    }
    if (form.password !== form.confirm) {
      toast({ title: "Error", description: "Passwords don't match", variant: "destructive" });
      return;
    }
    if (form.password.length < 6) {
      toast({ title: "Error", description: "Password must be at least 6 characters", variant: "destructive" });
      return;
    }
    const users = JSON.parse(localStorage.getItem("airline_users") || "[]");
    users.push({ name: form.name, email: form.email, phone: form.phone, password: form.password });
    localStorage.setItem("airline_users", JSON.stringify(users));
    localStorage.setItem("airline_user", JSON.stringify({ name: form.name, email: form.email, phone: form.phone }));
    toast({ title: "Account created!", description: "Welcome to AnandAirline" });
    navigate("/");
  };

  const fields = [
    { key: "name", label: "Full Name", icon: User, type: "text", placeholder: "John Doe" },
    { key: "email", label: "Email", icon: Mail, type: "email", placeholder: "you@example.com" },
    { key: "phone", label: "Phone Number", icon: Phone, type: "tel", placeholder: "+91 98765 43210" },
    { key: "password", label: "Password", icon: Lock, type: "password", placeholder: "••••••••" },
    { key: "confirm", label: "Confirm Password", icon: Lock, type: "password", placeholder: "••••••••" },
  ];

  return (
    <div className="min-h-screen airline-gradient flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-primary-foreground mb-2">
            <Plane className="h-10 w-10" />
            <span className="text-3xl font-bold">AnandAirline</span>
          </div>
          <p className="text-primary-foreground/70">Create your account</p>
        </div>
        <div className="glass-card rounded-xl p-8">
          <form onSubmit={handleSignup} className="space-y-4">
            {fields.map(f => (
              <div key={f.key} className="space-y-1.5">
                <label className="text-sm font-medium text-card-foreground">{f.label}</label>
                <div className="relative">
                  <f.icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input type={f.type} value={(form as any)[f.key]} onChange={e => update(f.key, e.target.value)} placeholder={f.placeholder} className="pl-10" />
                </div>
              </div>
            ))}
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-11 mt-2">Create Account</Button>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
