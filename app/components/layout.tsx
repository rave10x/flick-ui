import { Suspense } from "react";

import { MobileNav, Sidebar } from "@/components/site/sidebar";
import type { ReactNode } from "react";

const ComponentsLayout = ({ children }: { children: ReactNode }) => (
  <>
    <Suspense fallback={null}>
      <MobileNav />
    </Suspense>
    <div className="mx-auto flex w-full max-w-[90rem] flex-1">
      <Suspense fallback={<aside className="hidden w-64 shrink-0 border-r lg:block" />}>
        <Sidebar />
      </Suspense>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  </>
);

export default ComponentsLayout;
