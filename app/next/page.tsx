import Link from "next/link";

import { DemoCard } from "@/components/site/demo-card";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { ToastDemo } from "@/components/site/toast-demo";

const SETUP = `// app/layout.tsx
import { Toaster } from "@/components/ui/toast";
import { ScrollProgress } from "@/components/ui/scroll-progress";

<body>
  <ScrollProgress />
  {children}
  <Toaster />
</body>

// app/template.tsx
import { PageTransition } from "@/components/ui/page-transition";
export default function Template({ children }) {
  return <PageTransition>{children}</PageTransition>;
}

// anywhere in a client component
import { toast } from "@/components/ui/toast";
toast.success("Saved", { description: "All changes synced." });`;

const NextKit = () => (
  <>
    <header className="bg-background/80 sticky top-0 z-20 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link className="font-semibold tracking-tight" href="/">
          Flick UI
        </Link>
        <ThemeToggle />
      </div>
    </header>
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16">
      <div className="flex max-w-2xl flex-col gap-4">
        <h1 className="text-5xl font-semibold tracking-tight text-balance">
          The Next.js kit.
        </h1>
        <p className="text-muted-foreground text-lg text-pretty">
          Three pieces most App Router projects end up needing: toasts, page
          transitions and a scroll progress bar. This site already uses all
          three. Navigate back to the home page, and scroll this one.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <DemoCard
          description="Call toast() from anywhere. Stacks, swipes away, and pauses on hover."
          slug="toast"
          title="Toast"
        >
          <ToastDemo />
        </DemoCard>
        <div className="flex flex-col gap-5">
          <DemoCard
            description="Fade and slide between pages. Drop into app/template.tsx."
            slug="page-transition"
            title="Page Transition"
          >
            <Link
              className="bg-primary text-primary-foreground rounded-xl px-4 py-2 text-sm font-medium"
              href="/"
            >
              Go home to see it
            </Link>
          </DemoCard>
          <DemoCard
            description="A spring-smoothed reading progress bar."
            slug="scroll-progress"
            title="Scroll Progress"
          >
            <p className="text-muted-foreground text-sm">
              Look at the top of the page while you scroll.
            </p>
          </DemoCard>
        </div>
      </div>
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Setup</h2>
        <pre className="bg-muted overflow-x-auto rounded-2xl p-5 font-mono text-sm leading-relaxed">
          {SETUP}
        </pre>
      </section>
      <div aria-hidden="true" className="h-48" />
    </main>
  </>
);

export default NextKit;
