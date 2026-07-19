import type { PropsWithChildren } from "react";

function MainLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {children}
    </div>
  );
}

export default MainLayout;
