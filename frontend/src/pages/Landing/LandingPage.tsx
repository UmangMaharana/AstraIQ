import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const features = [
  {
    title: "AI Insights",
    description:
      "Surface the signals that matter from across your business data, without losing the context behind them.",
  },
  {
    title: "Predictive Analytics",
    description:
      "See potential outcomes earlier, so your team can focus its attention where it will have the greatest impact.",
  },
  {
    title: "Explainable Decisions",
    description:
      "Understand the reasoning behind every recommendation and bring clarity to the decisions that move your business forward.",
  },
] as const;

const technologyNames = ["Microsoft", "AWS", "OpenAI", "PostgreSQL"] as const;

function LandingPage() {
  return (
    <div id="top">
      <header className="sticky top-0 z-10 border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
          <a className="text-lg font-semibold tracking-tight" href="#top">
            AstraIQ
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            <a className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="#features">
              Features
            </a>
            <a className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="#about">
              About
            </a>
            <a
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              href="#documentation"
            >
              Documentation
            </a>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Button type="button" variant="ghost">
              Sign In
            </Button>
            <Button asChild>
              <a href="#features">Get Started</a>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-muted-foreground">Decision intelligence, made clear</p>
            <h1 className="mt-6 font-heading text-5xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
              Transform Data Into Decisions.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              AstraIQ brings your business data into focus, turning complex signals into clear insights,
              thoughtful predictions, and decisions your team can understand and act on.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#features">Explore AstraIQ</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#documentation">View documentation</a>
              </Button>
            </div>
          </div>
        </section>

        <section aria-labelledby="features-heading" className="border-y border-border bg-muted/30" id="features">
          <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-32">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-muted-foreground">Built for better judgment</p>
              <h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-0.03em] sm:text-4xl" id="features-heading">
                Clarity for every important decision.
              </h2>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={feature.title}>
                  <CardHeader>
                    <span className="text-sm font-medium text-muted-foreground">0{index + 1}</span>
                    <CardTitle className="mt-5 text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="leading-7">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="about" className="mx-auto max-w-6xl px-6 py-20 lg:px-8" id="about">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-muted-foreground">Designed for modern data teams</p>
              <h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-0.03em]">
                A quieter way to make confident calls.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              Technology names below are visual placeholders only and do not indicate partnerships or endorsements.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 border-y border-border sm:grid-cols-4">
            {technologyNames.map((name) => (
              <div className="py-7 text-center text-sm font-medium tracking-wide text-muted-foreground" key={name}>
                {name}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 pb-8 lg:px-8" id="documentation">
        <Separator />
        <div className="flex flex-col gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AstraIQ. All rights reserved.</p>
          <div className="flex gap-5">
            <span>GitHub</span>
            <span>Documentation</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
