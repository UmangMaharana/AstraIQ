import type { PropsWithChildren } from "react";
import { ThemeProvider } from "./ThemeProvider";

function AppProviders({ children }: PropsWithChildren) {
  return <ThemeProvider>{children}</ThemeProvider>;
}

export default AppProviders;
