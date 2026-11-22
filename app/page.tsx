import Link from "next/link";

import { DemoCard } from "@/components/site/demo-card";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { AnimatedCheckbox } from "@/registry/flick/animated-checkbox";
import { AnimatedCounter } from "@/registry/flick/animated-counter";
import { AnimatedSwitch } from "@/registry/flick/animated-switch";
import { AnimatedTabs } from "@/registry/flick/animated-tabs";
import { CopyButton } from "@/registry/flick/copy-button";
import { FloatingInput } from "@/registry/flick/floating-input";
import { LikeButton } from "@/registry/flick/like-button";
import { MagneticButton } from "@/registry/flick/magnetic-button";
import { OtpInput } from "@/registry/flick/otp-input";
import { RippleButton } from "@/registry/flick/ripple-button";
import { ShimmerSkeleton } from "@/registry/flick/shimmer-skeleton";
import { SpotlightCard } from "@/registry/flick/spotlight-card";
import { StatefulButton } from "@/registry/flick/stateful-button";
import { TiltCard } from "@/registry/flick/tilt-card";

const wait = async () => {
  "use server";
  await new Promise((resolve) => setTimeout(resolve, 1400));
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="flex flex-col gap-5">
    <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
  </section>
);

const Home = () => (
  <>
    <header className="bg-background/80 sticky top-0 z-20 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <span className="font-semibold tracking-tight">Flick UI</span>
        <div className="flex items-center gap-4">
          <Link className="text-muted-foreground hover:text-foreground text-sm transition-colors" href="/next">
            Next.js kit
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-16">
      <div className="flex max-w-2xl flex-col gap-4">
        <h1 className="text-5xl font-semibold tracking-tight text-balance">
          Small motions that make interfaces feel alive.
        </h1>
        <p className="text-muted-foreground text-lg text-pretty">
          A personal library of animated micro-interactions. Copy any
          component into your project with one command, then make it yours.
        </p>
      </div>

      <Section title="Buttons & toggles">
        <DemoCard slug="magnetic-button" title="Magnetic Button" description="A button that gently follows the cursor with a spring.">
          <MagneticButton>Hover me</MagneticButton>
        </DemoCard>
        <DemoCard slug="ripple-button" title="Ripple Button" description="Click ripple that expands from the pointer position.">
          <RippleButton>Click me</RippleButton>
        </DemoCard>
        <DemoCard slug="animated-switch" title="Animated Switch" description="Spring-physics toggle that stretches while pressed.">
          <AnimatedSwitch label="Notifications" />
        </DemoCard>
        <DemoCard slug="like-button" title="Like Button" description="Heart with a pop and particle burst.">
          <LikeButton />
        </DemoCard>
        <DemoCard slug="copy-button" title="Copy Button" description="Copy to clipboard with an icon morph to a check.">
          <CopyButton value="npx shadcn@latest add flick-ui" />
        </DemoCard>
      </Section>

      <Section title="Inputs & forms">
        <DemoCard slug="floating-input" title="Floating Input" description="Input with a floating label and animated focus ring.">
          <FloatingInput label="Email address" type="email" />
        </DemoCard>
        <DemoCard slug="animated-checkbox" title="Animated Checkbox" description="Checkbox whose tick draws itself.">
          <AnimatedCheckbox label="Remember me" />
        </DemoCard>
        <DemoCard slug="otp-input" title="OTP Input" description="One-time code input with paste support and popping digits.">
          <OtpInput length={4} />
        </DemoCard>
      </Section>

      <Section title="Cards & hover">
        <DemoCard slug="tilt-card" title="Tilt Card" description="3D tilt card with a moving glare.">
          <TiltCard className="w-52">
            <p className="text-sm font-medium">Move your cursor</p>
            <p className="text-muted-foreground mt-1 text-xs">The card tilts toward you.</p>
          </TiltCard>
        </DemoCard>
        <DemoCard slug="spotlight-card" title="Spotlight Card" description="Card with a glow and border that follow the cursor.">
          <SpotlightCard className="w-52">
            <p className="text-sm font-medium">Spotlight</p>
            <p className="text-muted-foreground mt-1 text-xs">Light follows the pointer.</p>
          </SpotlightCard>
        </DemoCard>
        <DemoCard slug="animated-tabs" title="Animated Tabs" description="Tabs with a sliding pill and keyboard support.">
          <AnimatedTabs
            tabs={[
              { content: <p className="text-muted-foreground text-sm">Overview content</p>, label: "Overview", value: "overview" },
              { content: <p className="text-muted-foreground text-sm">Activity content</p>, label: "Activity", value: "activity" },
              { content: <p className="text-muted-foreground text-sm">Settings content</p>, label: "Settings", value: "settings" },
            ]}
          />
        </DemoCard>
      </Section>

      <Section title="Feedback & loaders">
        <DemoCard slug="animated-counter" title="Animated Counter" description="Number that springs up to its value when scrolled into view.">
          <AnimatedCounter
            className="text-5xl font-semibold"
            format={{ currency: "USD", maximumFractionDigits: 0, style: "currency" }}
            value={84_230}
          />
        </DemoCard>
        <DemoCard slug="shimmer-skeleton" title="Shimmer Skeleton" description="Loading placeholder with a sweeping shimmer.">
          <div className="flex w-52 items-center gap-3">
            <ShimmerSkeleton className="size-12 shrink-0 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <ShimmerSkeleton className="h-3 w-full" />
              <ShimmerSkeleton className="h-3 w-2/3" />
            </div>
          </div>
        </DemoCard>
        <DemoCard slug="stateful-button" title="Stateful Button" description="Button that morphs idle, loading, success and error.">
          <StatefulButton onAction={wait}>Save changes</StatefulButton>
        </DemoCard>
      </Section>
    </main>
  </>
);

export default Home;
