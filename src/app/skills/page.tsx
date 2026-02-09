"use client";

import dynamic from "next/dynamic";
import SiteShell from "../_components/SiteShell";
import SectionLoading from "../_components/SectionLoading";

const SkillsSection = dynamic(() => import("../_components/SkillsSection"), {
  ssr: false,
  loading: () => <SectionLoading />,
});

export default function SkillsPage() {
  return (
    <SiteShell>
      <div id="content" className="scroll-mt-28">
        <SkillsSection />
      </div>
    </SiteShell>
  );
}
