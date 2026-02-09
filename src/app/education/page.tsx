"use client";

import dynamic from "next/dynamic";
import SiteShell from "../_components/SiteShell";
import SectionLoading from "../_components/SectionLoading";

const EducationSection = dynamic(() => import("../_components/EducationSection"), {
  ssr: false,
  loading: () => <SectionLoading />,
});

export default function EducationPage() {
  return (
    <SiteShell>
      <div id="content" className="scroll-mt-28">
        <EducationSection />
      </div>
    </SiteShell>
  );
}
