import { PageTransition } from "@/registry/flick/page-transition";
import type { ReactNode } from "react";

const Template = ({ children }: { children: ReactNode }) => (
  <PageTransition>{children}</PageTransition>
);

export default Template;
