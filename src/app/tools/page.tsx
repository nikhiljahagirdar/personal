"use client";

import dynamic from "next/dynamic";
import SiteShell from "../_components/SiteShell";
import SectionLoading from "../_components/SectionLoading";

const ToolsSection = dynamic(() => import("../_components/ToolsSection"), {
  ssr: false,
  loading: () => <SectionLoading />,
});

export default function ToolsPage() {
  return (
    <SiteShell>
      <div id="content" className="scroll-mt-28">
        <ToolsSection />
      </div>
    </SiteShell>
  );
}
