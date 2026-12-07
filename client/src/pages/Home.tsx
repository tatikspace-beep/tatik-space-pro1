import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Satellite, ChartNoAxesCombined, BrainCircuit, Code2, Sparkles, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { publicHomeCopy } from "@/lib/publicHomeCopy";
// PromoBox is rendered globally via App.tsx

export default function Home() {
  const { language } = useLanguage();
  const copy = publicHomeCopy[language] ?? publicHomeCopy.en;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="container text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span>{copy.badge}</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-tight">
            {copy.headline} <br />
            <span className="text-primary">
              {copy.highlight}
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            {copy.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/analysis/remote-sensing">
              <Button size="lg" className="h-12 px-8 text-lg font-semibold glow-primary">
                {copy.editorCta} <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/analysis/portals">
              <Button size="lg" variant="outline" className="h-12 px-8 text-lg font-semibold">
                {copy.marketplaceCta}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Evolution section */}
      <section className="border-b border-border py-16">
        <div className="container max-w-5xl">
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
            {language === "it"
              ? "Sviluppo web e analisi, in un solo spazio"
              : "Web development and data analysis in one place"}
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-center text-lg text-muted-foreground">
            {language === "it"
              ? "Dall’editor cloud con assistente AI e anteprima fino al telerilevamento Sentinel-2, all’analisi statistica e al machine learning: scegli gli strumenti adatti al tuo progetto."
              : "From a cloud editor with AI assistance and preview to Sentinel-2 remote sensing, statistical analysis, and machine learning: choose the tools that fit your project."}
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="home-feature-grid grid grid-cols-1 md:grid-cols-3">
            <Link href="/analysis/remote-sensing" className="home-feature-card rounded-2xl bg-card border border-border transition-colors hover:border-primary/50">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Satellite className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{copy.editorTitle}</h3>
              <p className="text-muted-foreground">{copy.editorDescription}</p>
            </Link>
            <Link href="/analysis/portals" className="home-feature-card rounded-2xl bg-card border border-border transition-colors hover:border-primary/50">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <ChartNoAxesCombined className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{copy.assistantTitle}</h3>
              <p className="text-muted-foreground">{copy.assistantDescription}</p>
            </Link>
            <Link href="/analysis/ml-studio" className="home-feature-card rounded-2xl bg-card border border-border transition-colors hover:border-primary/50">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{copy.backupTitle}</h3>
              <p className="text-muted-foreground">{copy.backupDescription}</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-12">
        <div className="container flex flex-col items-center justify-between gap-5 md:flex-row">
          <div>
            <h2 className="text-2xl font-bold">
              {language === "it" ? "Altri strumenti Tatik.space" : "More Tatik.space tools"}
            </h2>
            <p className="mt-1 text-muted-foreground">
              {language === "it"
                ? "Sono disponibili anche l’editor web e il marketplace di template."
                : "The web editor and template marketplace are also available."}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/editor">
              <Button variant="outline">
                <Code2 className="mr-2 h-4 w-4" />
                {language === "it" ? "Editor web" : "Web editor"}
              </Button>
            </Link>
            <Link href="/marketplace">
              <Button variant="outline">
                {language === "it" ? "Template web" : "Web templates"}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* PromoBox is rendered globally above footer */}
    </div>
  );
}
