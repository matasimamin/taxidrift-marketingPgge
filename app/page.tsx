"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  Calculator,
  Car,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Menu,
  Smartphone,
  Users,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const navLinks = [
  { label: "Funktioner", href: "#funktioner" },
  { label: "Förare", href: "#förare" },
  { label: "Åkerier", href: "#åkerier" },
  { label: "Kontakt", href: "#kontakt" },
] as const;

const stats = [
  { icon: Building2, label: "Åkerier", value: "5+" },
  { icon: Users, label: "Förare", value: "50+" },
  { icon: Car, label: "Fordon", value: "30+" },
  { icon: BarChart3, label: "Digitalt", value: "100%" },
] as const;

const featuresDrivers = [
  {
    icon: Clock,
    title: "Rapportera arbetstid",
    description: "Logga start- och sluttider enkelt direkt i appen efter varje pass.",
  },
  {
    icon: BarChart3,
    title: "Registrera intäkter",
    description: "Rapportera dagens intäkter snabbt – inga papper, inga kvitton att spara.",
  },
  {
    icon: CalendarDays,
    title: "Se ditt schema",
    description: "Kolla dina kommande pass och schemaändringar i realtid.",
  },
] as const;

const featuresFleet = [
  {
    icon: Car,
    title: "Fordonshantering",
    description: "Lägg till bilar och håll reda på alla dina fordon på ett ställe.",
  },
  {
    icon: Bell,
    title: "Påminnelser",
    description: "Få automatiska påminnelser för plombering, besiktning och service.",
  },
  {
    icon: Users,
    title: "Förarhantering",
    description: "Lägg till förare, tilldela fordon och hantera all personal.",
  },
  {
    icon: Calculator,
    title: "Automatisk ersättning",
    description: "Beräkna förarnas ersättning automatiskt baserat på rapporterade data.",
  },
  {
    icon: CalendarDays,
    title: "Schemaläggning",
    description: "Planera och fördela pass smidigt med drag-and-drop-schema.",
  },
  {
    icon: FileText,
    title: "Digitala rapporter",
    description: "Se förarrapporter med tid, datum och intäkter – slipp allt pappersarbete.",
  },
] as const;

const companyHighlights = [
  "Översikt över alla åkerier i bolaget",
  "Samlad rapportering och statistik",
  "Jämför prestanda mellan åkerier",
  "Central administration av förare och fordon",
] as const;

const screenshotLabels = ["Förarvy", "Åkeriöversikt", "Schemaläggning"] as const;

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => (
  <Card className="group border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
    <CardContent className="flex flex-col gap-3 p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {icon}
      </div>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Car className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold tracking-tight text-foreground">
            Taxi<span className="text-primary">drift</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ label, href }) => (
            <a key={label} href={href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              {label}
            </a>
          ))}
          <Button size="sm">Logga in</Button>
        </nav>

        <button
          className="text-foreground md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Växla meny"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="animate-fade-in flex flex-col gap-4 border-t bg-card px-6 py-4 md:hidden">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </a>
          ))}
          <Button size="sm" className="w-fit">
            Logga in
          </Button>
        </nav>
      )}
    </header>
  );
};

const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 sm:py-28 lg:py-36">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="animate-fade-in">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            Ny generation taxiadmin
          </span>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Digitalisera ditt <span className="text-primary">taxiföretag</span>
          </h1>
          <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Slipp pappersarbete. Låt förare rapportera arbetstid och intäkter direkt i appen. Hantera bilar,
            scheman och ersättningar – allt på ett ställe.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="gap-2">
              Kom igång <ChevronRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Läs mer
            </Button>
          </div>
        </div>

        <div className="relative animate-fade-in [animation-delay:200ms]">
          <div className="mx-auto aspect-[4/3] max-w-md overflow-hidden rounded-2xl border bg-muted/50 shadow-lg">
            <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
              <Smartphone className="h-16 w-16 text-primary/30" />
              <p className="text-sm text-muted-foreground">App-screenshot kommer här</p>
            </div>
          </div>
          <div className="absolute -right-8 -top-8 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 -z-10 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
        </div>
      </div>
    </div>
  </section>
);

const FeaturesDrivers = () => (
  <section id="förare" className="bg-background py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
          För Förare
        </span>
        <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Allt föraren behöver – i fickan</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Rapportera direkt, se ditt schema och håll koll på dina intäkter utan krångel.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuresDrivers.map(({ icon: Icon, title, description }) => (
          <FeatureCard key={title} icon={<Icon className="h-5 w-5" />} title={title} description={description} />
        ))}
      </div>
    </div>
  </section>
);

const FeaturesFleet = () => (
  <section id="åkerier" className="bg-muted/30 py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
          För Åkerier
        </span>
        <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Fullständig kontroll över ditt åkeri</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Hantera fordon, förare, scheman och ersättningar – automatiskt.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuresFleet.map(({ icon: Icon, title, description }) => (
          <FeatureCard key={title} icon={<Icon className="h-5 w-5" />} title={title} description={description} />
        ))}
      </div>
    </div>
  </section>
);

const FeaturesCompany = () => (
  <section className="bg-background py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            För Bolag
          </span>
          <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">Flera åkerier – ett system</h2>
          <p className="mb-8 text-muted-foreground leading-relaxed">
            Administrera flera åkerier under samma bolag. Få samlad statistik, jämför prestanda och ta datadrivna beslut.
          </p>
          <ul className="space-y-4">
            {companyHighlights.map((text) => (
              <li key={text} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm text-foreground">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map(({ icon: Icon, label, value }) => (
            <Card key={label} className="border bg-card p-6 text-center">
              <Icon className="mx-auto mb-3 h-8 w-8 text-primary" />
              <p className="text-2xl font-bold text-foreground">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Screenshots = () => (
  <section id="funktioner" className="bg-muted/30 py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
          Screenshots
        </span>
        <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Se appen i aktion</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Här kommer skärmdumpar från Taxidrift – lägg till era egna bilder.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {screenshotLabels.map((label) => (
          <div key={label} className="aspect-video overflow-hidden rounded-xl border bg-muted/50 shadow-sm">
            <div className="flex h-full flex-col items-center justify-center gap-2 p-6">
              <Smartphone className="h-10 w-10 text-primary/20" />
              <p className="text-sm font-medium text-muted-foreground">{label}</p>
              <p className="text-xs text-muted-foreground/60">Screenshot placeholder</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="kontakt" className="border-t bg-card py-12">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <Car className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold text-foreground">
              Taxi<span className="text-primary">drift</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Den moderna plattformen för att administrera ditt taxiföretag – digitalt och enkelt.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Produkt</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="#funktioner" className="transition-colors hover:text-primary">
                Funktioner
              </a>
            </li>
            <li>
              <a href="#förare" className="transition-colors hover:text-primary">
                För Förare
              </a>
            </li>
            <li>
              <a href="#åkerier" className="transition-colors hover:text-primary">
                För Åkerier
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Företag</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="#" className="transition-colors hover:text-primary">
                Om oss
              </a>
            </li>
            <li>
              <a href="#kontakt" className="transition-colors hover:text-primary">
                Kontakt
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-primary">
                Integritetspolicy
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Kontakt</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>info@taxidrift.se</li>
            <li>+46 70 123 45 67</li>
          </ul>
        </div>
      </div>
      <div className="mt-10 border-t pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Taxidrift. Alla rättigheter förbehållna.
      </div>
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturesDrivers />
        <FeaturesFleet />
        <FeaturesCompany />
        <Screenshots />
      </main>
      <Footer />
    </div>
  );
}
