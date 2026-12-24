import { IllustrationsView } from "@/app/illustrations/illustrations-view";
import { buildSocialMetadata } from "@/lib/og/metadata";

export const metadata = buildSocialMetadata(
  "Illustrations | Flick UI",
  "Animated isometric SVG illustrations for empty states, product pages, and status screens."
);

const IllustrationsPage = () => <IllustrationsView />;

export default IllustrationsPage;
