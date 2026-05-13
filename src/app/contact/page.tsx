"use client";

import dynamic from "next/dynamic";
import SiteShell from "../_components/SiteShell";
import SectionLoading from "../_components/SectionLoading";

const ContactSection = dynamic(() => import("../_components/ContactSection"), {
  ssr: false,
  loading: () => <SectionLoading />,
});

export default function ContactPage() {
  return (
    <SiteShell>
      <div id="content" className="scroll-mt-28">
        <ContactSection />
      </div>
    </SiteShell>
  );
}
