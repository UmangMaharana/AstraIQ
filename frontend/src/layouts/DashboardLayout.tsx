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
import type { PropsWithChildren } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

interface NavigationItem {
  label: string;
  icon: LucideIcon;
  to: string;
}

const navigationItems: NavigationItem[] = [
  { label: "Overview", icon: LayoutDashboard, to: "/dashboard" },
  { label: "Projects", icon: FolderKanban, to: "/projects" },
  { label: "Analytics", icon: ChartColumn, to: "/analytics" },
  { label: "AI Assistant", icon: Bot, to: "/ai" },
  { label: "Reports", icon: FileText, to: "/reports" },
  { label: "Settings", icon: Settings, to: "/settings" },
];

function DashboardLayout({ children }: PropsWithChildren) {
  const { pathname } = useLocation();
  const activeItem = navigationItems.find((item) => item.to === pathname);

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
              <NavLink
                className={({ isActive }) =>
                  `flex h-10 items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-secondary text-secondary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`
                }
                end
                key={item.label}
                to={item.to}
              >
                <Icon aria-hidden="true" className="size-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-[280px]">
        <header className="flex h-18 items-center justify-between border-b border-border px-6 lg:px-8">
          <div className="text-sm">
            <span className="text-muted-foreground">Dashboard</span>
            <span aria-hidden="true" className="mx-2 text-muted-foreground">/</span>
            <span className="font-medium">{activeItem?.label}</span>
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
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
