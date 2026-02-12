import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Clock,
  Car,
  Users,
  FileText,
  CalendarDays,
  Calculator,
  Bell,
  Building2,
  BarChart3,
  Smartphone,
  ChevronRight,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <Car className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold tracking-tight text-foreground">
            Taxi<span className="text-primary">drift</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {["Funktioner", "Förare", "Åkerier", "Kontakt"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {label}
            </a>
          ))}
          <Button size="sm">Logga in</Button>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="flex flex-col gap-4 border-t bg-card px-6 py-4 md:hidden animate-fade-in">
          {["Funktioner", "Förare", "Åkerier", "Kontakt"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="text-sm font-medium text-muted-foreground hover:text-primary"
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </a>
          ))}
          <Button size="sm" className="w-fit">Logga in</Button>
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
            Digitalisera ditt{" "}
            <span className="text-primary">taxiföretag</span>
          </h1>
          <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Slipp pappersarbete. Låt förare rapportera arbetstid och intäkter direkt i appen.
            Hantera bilar, scheman och ersättningar – allt på ett ställe.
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

        {/* Screenshot placeholder */}
        <div className="relative animate-fade-in [animation-delay:200ms]">
          <div className="mx-auto aspect-[4/3] max-w-md overflow-hidden rounded-2xl border bg-muted/50 shadow-lg">
            <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
              <Smartphone className="h-16 w-16 text-primary/30" />
              <p className="text-sm text-muted-foreground">
                App-screenshot kommer här
              </p>
            </div>
          </div>
          {/* Decorative blob */}
          <div className="absolute -right-8 -top-8 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 -z-10 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
        </div>
      </div>
    </div>
  </section>
);

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => (
  <Card className="group border bg-card transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
    <CardContent className="flex flex-col gap-3 p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {icon}
      </div>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const FeaturesDrivers = () => (
  <section id="förare" className="py-20 sm:py-24 bg-background">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
          För Förare
        </span>
        <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
          Allt föraren behöver – i fickan
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Rapportera direkt, se ditt schema och håll koll på dina intäkter utan krångel.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          icon={<Clock className="h-5 w-5" />}
          title="Rapportera arbetstid"
          description="Logga start- och sluttider enkelt direkt i appen efter varje pass."
        />
        <FeatureCard
          icon={<BarChart3 className="h-5 w-5" />}
          title="Registrera intäkter"
          description="Rapportera dagens intäkter snabbt – inga papper, inga kvitton att spara."
        />
        <FeatureCard
          icon={<CalendarDays className="h-5 w-5" />}
          title="Se ditt schema"
          description="Kolla dina kommande pass och schemaändringar i realtid."
        />
      </div>
    </div>
  </section>
);

const FeaturesFleet = () => (
  <section id="åkerier" className="py-20 sm:py-24 bg-muted/30">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
          För Åkerier
        </span>
        <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
          Fullständig kontroll över ditt åkeri
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Hantera fordon, förare, scheman och ersättningar – automatiskt.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          icon={<Car className="h-5 w-5" />}
          title="Fordonshantering"
          description="Lägg till bilar och håll reda på alla dina fordon på ett ställe."
        />
        <FeatureCard
          icon={<Bell className="h-5 w-5" />}
          title="Påminnelser"
          description="Få automatiska påminnelser för plombering, besiktning och service."
        />
        <FeatureCard
          icon={<Users className="h-5 w-5" />}
          title="Förarhantering"
          description="Lägg till förare, tilldela fordon och hantera all personal."
        />
        <FeatureCard
          icon={<Calculator className="h-5 w-5" />}
          title="Automatisk ersättning"
          description="Beräkna förarnas ersättning automatiskt baserat på rapporterade data."
        />
        <FeatureCard
          icon={<CalendarDays className="h-5 w-5" />}
          title="Schemaläggning"
          description="Planera och fördela pass smidigt med drag-and-drop-schema."
        />
        <FeatureCard
          icon={<FileText className="h-5 w-5" />}
          title="Digitala rapporter"
          description="Se förarrapporter med tid, datum och intäkter – slipp allt pappersarbete."
        />
      </div>
    </div>
  </section>
);

const FeaturesCompany = () => (
  <section className="py-20 sm:py-24 bg-background">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            För Bolag
          </span>
          <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">
            Flera åkerier – ett system
          </h2>
          <p className="mb-8 text-muted-foreground leading-relaxed">
            Administrera flera åkerier under samma bolag. Få samlad statistik, jämför prestanda
            och ta datadrivna beslut.
          </p>
          <ul className="space-y-4">
            {[
              "Översikt över alla åkerier i bolaget",
              "Samlad rapportering och statistik",
              "Jämför prestanda mellan åkerier",
              "Central administration av förare och fordon",
            ].map((text) => (
              <li key={text} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm text-foreground">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card className="border bg-card p-6 text-center">
            <Building2 className="mx-auto mb-3 h-8 w-8 text-primary" />
            <p className="text-2xl font-bold text-foreground">5+</p>
            <p className="text-xs text-muted-foreground">Åkerier</p>
          </Card>
          <Card className="border bg-card p-6 text-center">
            <Users className="mx-auto mb-3 h-8 w-8 text-primary" />
            <p className="text-2xl font-bold text-foreground">50+</p>
            <p className="text-xs text-muted-foreground">Förare</p>
          </Card>
          <Card className="border bg-card p-6 text-center">
            <Car className="mx-auto mb-3 h-8 w-8 text-primary" />
            <p className="text-2xl font-bold text-foreground">30+</p>
            <p className="text-xs text-muted-foreground">Fordon</p>
          </Card>
          <Card className="border bg-card p-6 text-center">
            <BarChart3 className="mx-auto mb-3 h-8 w-8 text-primary" />
            <p className="text-2xl font-bold text-foreground">100%</p>
            <p className="text-xs text-muted-foreground">Digitalt</p>
          </Card>
        </div>
      </div>
    </div>
  </section>
);

const Screenshots = () => (
  <section id="funktioner" className="py-20 sm:py-24 bg-muted/30">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
          Screenshots
        </span>
        <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
          Se appen i aktion
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Här kommer skärmdumpar från Taxidrift – lägg till era egna bilder.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {["Förarvy", "Åkeriöversikt", "Schemaläggning"].map((label) => (
          <div
            key={label}
            className="aspect-video overflow-hidden rounded-xl border bg-muted/50 shadow-sm"
          >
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
          <p className="text-sm text-muted-foreground leading-relaxed">
            Den moderna plattformen för att administrera ditt taxiföretag – digitalt och enkelt.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Produkt</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#funktioner" className="hover:text-primary transition-colors">Funktioner</a></li>
            <li><a href="#förare" className="hover:text-primary transition-colors">För Förare</a></li>
            <li><a href="#åkerier" className="hover:text-primary transition-colors">För Åkerier</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Företag</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-primary transition-colors">Om oss</a></li>
            <li><a href="#kontakt" className="hover:text-primary transition-colors">Kontakt</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Integritetspolicy</a></li>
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

const Index = () => {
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
};

export default Index;
