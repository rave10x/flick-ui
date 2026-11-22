import { redirect } from "next/navigation";

import { orderedComponents } from "@/lib/registry";

const ComponentsIndex = () => redirect(`/components/${orderedComponents[0].slug}`);

export default ComponentsIndex;
