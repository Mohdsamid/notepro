import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search, Database, Code, Coffee, BookOpen, Upload, Download,
  Users, Sparkles, ShieldCheck, Zap, GraduationCap, Star,
  ArrowRight, FileText, Globe, Cpu, Network,
} from "lucide-react";
import Layout from "@/components/Layout";
import NoteCard from "@/components/NoteCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Note } from "@/data/notes";
import { supabase } from "@/integrations/supabase/client";

const categories = [
  { name: "DSA", icon: Code, color: "from-blue-500/10 to-indigo-500/10" },
  { name: "DBMS", icon: Database, color: "from-emerald-500/10 to-teal-500/10" },
  { name: "Java", icon: Coffee, color: "from-amber-500/10 to-orange-500/10" },
  { name: "Web Development", icon: Globe, color: "from-pink-500/10 to-rose-500/10" },
  { name: "Operating Systems", icon: Cpu, color: "from-violet-500/10 to-purple-500/10" },
  { name: "Computer Networks", icon: Network, color: "from-cyan-500/10 to-sky-500/10" },
];

const features = [
  { icon: Zap, title: "Lightning Fast", desc: "Find the notes you need in seconds with smart search and category filters." },
  { icon: ShieldCheck, title: "Secure & Reliable", desc: "Built on enterprise-grade cloud storage with encrypted file delivery." },
  { icon: Users, title: "Built for Students", desc: "Made by BCA students, for BCA students — practical features, no clutter." },
  { icon: Sparkles, title: "Always Free", desc: "Upload, share and download — no paywalls, no ads, no spam." },
];

const steps = [
  { n: "01", title: "Sign Up", desc: "Create your free account with just an email." },
  { n: "02", title: "Upload Notes", desc: "Share your study material — PDFs, slides, handwritten notes." },
  { n: "03", title: "Help Others", desc: "Your notes help juniors and classmates ace their exams." },
];

const testimonials = [
  { name: "Priya S.", role: "BCA 5th Sem", text: "Found my entire DBMS unit-3 notes here the night before exams. Lifesaver!", rating: 5 },
  { name: "Rohit K.", role: "BCA 3rd Sem", text: "Clean interface, fast downloads. Way better than WhatsApp groups.", rating: 5 },
  { name: "Anjali M.", role: "BCA 6th Sem", text: "I uploaded my Java notes and they got 200+ downloads in a week. Feels great to help.", rating: 5 },
];

const Home = () => {
  const [q, setQ] = useState("");
  const [recent, setRecent] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ notes: 0, downloads: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    supabase
      .from("notes")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(6)
      .then(({ data }) => {
        setRecent((data as Note[]) ?? []);
        setLoading(false);
      });

    supabase.from("notes").select("downloads").then(({ data }) => {
      if (data) {
        setStats({
          notes: data.length,
          downloads: data.reduce((s, n: any) => s + (n.downloads ?? 0), 0),
        });
      }
    });
  }, []);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/notes?q=${encodeURIComponent(q)}`);
  };

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-soft">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-primary-glow/10 blur-3xl" />
        </div>
        <div className="container py-20 text-center">
          <div className="mx-auto mb-5 inline-flex animate-fade-in items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-soft">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Trusted by BCA students across India
          </div>
          <h1 className="mb-4 animate-fade-in-up text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Find & Share <span className="text-gradient">College Notes</span>
            <br />in One Place
          </h1>
          <p className="mx-auto mb-8 max-w-2xl animate-fade-in text-base text-muted-foreground sm:text-lg">
            A clean, modern hub for BCA students to upload, browse and download study notes by subject and semester. Built to make exam prep stress-free.
          </p>
          <form onSubmit={onSearch} className="mx-auto mb-6 flex max-w-xl animate-scale-in gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by title, subject, semester..."
                className="h-12 pl-10 shadow-soft transition-smooth focus-visible:shadow-elegant"
              />
            </div>
            <Button type="submit" size="lg" className="h-12 shadow-soft transition-smooth hover:shadow-elegant">
              Search
            </Button>
          </form>
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
            <Button asChild variant="outline" size="lg" className="transition-smooth hover:shadow-soft">
              <Link to="/notes"><BookOpen className="mr-2 h-4 w-4" /> Browse Notes</Link>
            </Button>
            <Button asChild size="lg" className="shadow-soft transition-smooth hover:shadow-elegant hover:-translate-y-0.5">
              <Link to="/upload"><Upload className="mr-2 h-4 w-4" /> Upload Notes</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-4">
            {[
              { label: "Notes Available", value: stats.notes || "—", icon: FileText },
              { label: "Downloads", value: stats.downloads || "—", icon: Download },
              { label: "Subjects", value: "10+", icon: GraduationCap },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-card/80 p-4 backdrop-blur transition-smooth hover:shadow-elegant hover:-translate-y-1">
                <s.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
                <div className="text-2xl font-bold text-foreground">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container py-16">
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl">Browse by Subject</h2>
          <p className="text-sm text-muted-foreground">Pick a subject to jump straight to relevant notes</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c, i) => (
            <Link
              key={c.name}
              to={`/notes?subject=${encodeURIComponent(c.name)}`}
              style={{ animationDelay: `${i * 60}ms` }}
              className={`group flex flex-col items-center gap-3 rounded-xl border border-border bg-gradient-to-br ${c.color} p-5 text-center transition-smooth hover:-translate-y-1 hover:border-primary hover:shadow-elegant animate-fade-in`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-card text-primary shadow-soft transition-smooth group-hover:scale-110 group-hover:shadow-glow">
                <c.icon className="h-6 w-6" />
              </div>
              <span className="text-sm font-semibold text-foreground">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="border-y border-border bg-accent/30 py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl">Why students love NoteShare</h2>
            <p className="text-sm text-muted-foreground">Everything you need, nothing you don't</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <Card key={f.title} style={{ animationDelay: `${i * 80}ms` }} className="group animate-fade-in border-border transition-smooth hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-hero text-primary-foreground shadow-soft transition-smooth group-hover:shadow-glow">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-1.5 font-semibold text-foreground">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT NOTES */}
      <section className="container py-16">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Recent Uploads</h2>
            <p className="mt-1 text-sm text-muted-foreground">Fresh notes from the community</p>
          </div>
          <Link to="/notes" className="group inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            View all <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-56" />)}
          </div>
        ) : recent.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-12 text-center">
            <FileText className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
            <p className="mb-1 font-medium text-foreground">No notes yet</p>
            <p className="text-sm text-muted-foreground">
              Be the first — <Link to="/upload" className="text-primary hover:underline">upload a note</Link>
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((n) => <NoteCard key={n.id} note={n} />)}
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section className="border-t border-border bg-accent/30 py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl">How It Works</h2>
            <p className="text-sm text-muted-foreground">Get started in 3 simple steps</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.n} style={{ animationDelay: `${i * 100}ms` }} className="relative animate-fade-in-up rounded-xl border border-border bg-card p-6 transition-smooth hover:shadow-elegant">
                <div className="mb-3 text-4xl font-bold text-gradient">{s.n}</div>
                <h3 className="mb-1.5 font-semibold text-foreground">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container py-16">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl">What students are saying</h2>
          <p className="text-sm text-muted-foreground">Real feedback from real users</p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Card key={t.name} style={{ animationDelay: `${i * 80}ms` }} className="animate-fade-in border-border transition-smooth hover:-translate-y-1 hover:shadow-elegant">
              <CardContent className="p-6">
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mb-4 text-sm text-foreground">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-hero text-sm font-semibold text-primary-foreground">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* DEVELOPER / ABOUT */}
      <section className="container py-16">
        <Card className="relative overflow-hidden border-border bg-gradient-soft p-8 shadow-soft md:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary-glow/20 blur-3xl" />
          <div className="relative grid items-center gap-8 md:grid-cols-[auto,1fr]">
            <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-3xl bg-gradient-hero shadow-glow md:mx-0">
              <GraduationCap className="h-16 w-16 text-primary-foreground" />
            </div>
            <div className="text-center md:text-left">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                <Code className="h-3.5 w-3.5" /> About the developer
              </div>
              <h2 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">
                Built by Alisha Naaz &amp; Nidhi Rai
              </h2>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                NoteShare is a final-year project crafted by{" "}
                <span className="font-medium text-foreground">BCA 6th Semester</span> students at{" "}
                <span className="font-medium text-foreground">IPS College, Chhindwara (M.P.)</span>.
                Designed and developed end-to-end — from database schema to the last pixel — with a
                focus on clean code, modern design, and real-world usefulness.
              </p>
              <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                {["React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"].map((t) => (
                  <span key={t} className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* CTA */}
      <section className="container pb-20">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-hero p-10 text-center shadow-elegant sm:p-14">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white blur-3xl" />
            <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="mb-3 text-2xl font-bold text-primary-foreground sm:text-3xl">
              Got notes? Help your juniors out.
            </h2>
            <p className="mx-auto mb-6 max-w-xl text-primary-foreground/90">
              Every upload helps another student. Takes less than a minute.
            </p>
            <Button asChild size="lg" variant="secondary" className="shadow-elegant transition-smooth hover:-translate-y-0.5 hover:shadow-glow">
              <Link to="/upload"><Upload className="mr-2 h-4 w-4" /> Upload Your First Note</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
