import { PageTransition } from "@/registry/flick/page-transition";

const Template = ({ children }: { children: React.ReactNode }) => (
  <PageTransition>{children}</PageTransition>
);

export default Template;
