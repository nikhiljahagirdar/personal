"use client";

import dynamic from "next/dynamic";
import SiteShell from "../_components/SiteShell";
import SectionLoading from "../_components/SectionLoading";

const ProductsSection = dynamic(() => import("../_components/ProductsSection"), {
  ssr: false,
  loading: () => <SectionLoading />,
});

export default function ProductsPage() {
  return (
    <SiteShell>
      <div id="content" className="scroll-mt-28">
        <ProductsSection />
      </div>
    </SiteShell>
  );
}
