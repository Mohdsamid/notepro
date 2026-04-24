import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

const Auth = ({ mode }: { mode: "login" | "signup" }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Logged in successfully!");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/` },
        });
        if (error) throw error;
        toast.success("Account created! You're signed in.");
      }
      navigate("/");
    } catch (err: any) {
      toast.error(err.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const isLogin = mode === "login";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-soft p-4">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-primary-glow/10 blur-3xl" />
      </div>
      <Card className="w-full max-w-md animate-scale-in border-border shadow-elegant">
        <CardContent className="p-8">
          <Link to="/" className="group mb-6 flex items-center justify-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-hero text-primary-foreground shadow-soft transition-smooth group-hover:shadow-glow">
              <BookOpen className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-foreground">Note<span className="text-gradient">Share</span></span>
          </Link>
          <h1 className="mb-1 text-center text-2xl font-bold text-foreground">
            {isLogin ? "Welcome back 👋" : "Create your account"}
          </h1>
          <p className="mb-6 text-center text-sm text-muted-foreground">
            {isLogin ? "Login to upload and download notes" : "Join free — takes 10 seconds"}
          </p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@college.edu" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-11" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="At least 6 characters" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="h-11" />
            </div>
            <Button type="submit" className="h-11 w-full shadow-soft transition-smooth hover:shadow-elegant" disabled={loading}>
              {loading ? "Please wait..." : isLogin ? "Login" : "Create Account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isLogin ? (
              <>New here? <Link to="/signup" className="font-medium text-primary hover:underline">Create an account</Link></>
            ) : (
              <>Already a member? <Link to="/login" className="font-medium text-primary hover:underline">Login</Link></>
            )}
          </p>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            By continuing you agree to our friendly terms 💙
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
