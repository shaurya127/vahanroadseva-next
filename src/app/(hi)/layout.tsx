import type { ReactNode } from "react";
import { Shell } from "@/components/site/Shell";

export { viewport } from "@/lib/viewport";

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="hi">{children}</Shell>;
}
