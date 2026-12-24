"use client";

import CatalogGrid from "@/components/blocks/catalog-grid";
import { useCart } from "./cart-context";
import { CATALOG, CATEGORIES } from "./site";

/** Flick UI "Catalog grid" block wired into Trace's live bench cart and datasheet configurator. */
export function Catalog() {
  const { addItem, openProductById } = useCart();

  return (
    <div className="scroll-mt-20" id="catalog">
      <CatalogGrid
        accentFillClassName="bg-spark"
        accentIndicatorClassName="bg-spark"
        accentTextClassName="text-spark-ink"
        categories={CATEGORIES}
        items={CATALOG}
        onAdd={(item) =>
          addItem({
            id: item.id,
            image: item.image,
            name: item.name,
            price: item.price,
            sku: item.sku,
          })
        }
        onInspect={(item) => openProductById(item.id)}
        showSearch
        title="Boards, servos & sensors"
      />
    </div>
  );
}
