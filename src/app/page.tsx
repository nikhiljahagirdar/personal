"use client";

import dynamic from "next/dynamic";
import SiteShell from "./_components/SiteShell";
import SectionLoading from "./_components/SectionLoading";

const CoreOverviewSection = dynamic(
  () => import("./_components/CoreOverviewSection"),
  { ssr: false, loading: () => <SectionLoading /> }
);

export default function HomePage() {
  return (
    <SiteShell showHero>
      <div id="content" className="scroll-mt-28">
        <CoreOverviewSection />
      </div>
    </SiteShell>
  );
}
