import { Suspense } from "react";

import { BlocksMobileNav, BlocksSidebar } from "@/components/site/blocks-sidebar";
import type { ReactNode } from "react";

const BlocksLayout = ({ children }: { children: ReactNode }) => (
  <>
    <Suspense fallback={null}>
      <BlocksMobileNav />
    </Suspense>
    <div className="mx-auto flex w-full max-w-[90rem] flex-1">
      <Suspense fallback={<aside className="hidden w-64 shrink-0 border-r lg:block" />}>
        <BlocksSidebar />
      </Suspense>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  </>
);

export default BlocksLayout;
