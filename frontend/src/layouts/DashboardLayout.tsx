import {
  Bot,
  ChartColumn,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Search,
  Settings,
  SunMoon,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

interface NavigationItem {
  label: string;
  icon: LucideIcon;
  isActive?: boolean;
}

const navigationItems: NavigationItem[] = [
  { label: "Overview", icon: LayoutDashboard, isActive: true },
  { label: "Projects", icon: FolderKanban },
  { label: "Analytics", icon: ChartColumn },
  { label: "AI Assistant", icon: Bot },
  { label: "Reports", icon: FileText },
  { label: "Settings", icon: Settings },
];

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 hidden w-[280px] border-r border-border bg-background lg:flex lg:flex-col">
        <div className="flex h-18 items-center px-7">
          <span className="text-lg font-semibold tracking-tight">AstraIQ</span>
        </div>
        <Separator />
        <nav aria-label="Dashboard navigation" className="flex flex-1 flex-col gap-1 px-4 py-6">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                className={`flex h-10 items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                  item.isActive
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
                key={item.label}
                type="button"
              >
                <Icon aria-hidden="true" className="size-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-[280px]">
        <header className="flex h-18 items-center justify-between border-b border-border px-6 lg:px-8">
          <div className="text-sm">
            <span className="text-muted-foreground">Dashboard</span>
            <span aria-hidden="true" className="mx-2 text-muted-foreground">/</span>
            <span className="font-medium">Overview</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative hidden w-56 sm:block">
              <Search aria-hidden="true" className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input aria-label="Search" className="pl-9" placeholder="Search" type="search" />
            </div>
            <Button aria-label="Theme settings" size="icon" type="button" variant="ghost">
              <SunMoon aria-hidden="true" />
            </Button>
            <div
              aria-label="User avatar placeholder"
              className="flex size-8 items-center justify-center rounded-full bg-secondary text-xs font-medium text-secondary-foreground"
              role="img"
            >
              U
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
          <div>
            <p className="text-sm text-muted-foreground">Dashboard</p>
            <h1 className="mt-1 font-heading text-3xl font-semibold tracking-[-0.03em]">Overview</h1>
          </div>

          <section aria-labelledby="kpi-cards-heading" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle id="kpi-cards-heading">KPI Cards</CardTitle>
                <CardDescription>Key performance indicators will appear here.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-3">
                {["first", "second", "third"].map((placeholder) => (
                  <div
                    aria-hidden="true"
                    className="h-24 rounded-lg bg-muted"
                    key={placeholder}
                  />
                ))}
              </CardContent>
            </Card>
          </section>

          <section aria-labelledby="analytics-charts-heading" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle id="analytics-charts-heading">Analytics Charts</CardTitle>
                <CardDescription>Visual analysis will appear here when data is available.</CardDescription>
              </CardHeader>
              <CardContent>
                <div aria-hidden="true" className="h-64 rounded-lg bg-muted" />
              </CardContent>
            </Card>
          </section>

          <section aria-labelledby="recent-activity-heading" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle id="recent-activity-heading">Recent Activity</CardTitle>
                <CardDescription>Recent workspace activity will appear here.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {["first", "second", "third", "fourth"].map((placeholder) => (
                  <div aria-hidden="true" className="h-12 rounded-lg bg-muted" key={placeholder} />
                ))}
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
