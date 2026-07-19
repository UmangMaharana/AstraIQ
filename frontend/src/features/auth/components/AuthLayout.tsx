import type { PropsWithChildren } from "react";
import { Link } from "react-router-dom";

function AuthLayout({ children }: PropsWithChildren) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12 text-foreground">
      <div className="w-full max-w-md">
        <Link className="mb-10 block text-center text-xl font-semibold tracking-tight" to="/">
          AstraIQ
        </Link>
        {children}
      </div>
    </main>
  );
}

export default AuthLayout;
