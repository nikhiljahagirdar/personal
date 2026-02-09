"use client";

import dynamic from "next/dynamic";
import SiteShell from "../_components/SiteShell";
import SectionLoading from "../_components/SectionLoading";

const TimelineSection = dynamic(() => import("../_components/TimelineSection"), {
  ssr: false,
  loading: () => <SectionLoading />,
});

export default function TimelinePage() {
  return (
    <SiteShell>
      <div id="content" className="scroll-mt-28">
        <TimelineSection />
      </div>
    </SiteShell>
  );
}
