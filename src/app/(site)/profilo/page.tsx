import type { Metadata } from "next";
import { User } from "lucide-react";
import { PageContainer, PageHeading } from "@/components/site/page-heading";
import { ComingSoonPanel } from "@/components/site/coming-soon-panel";

export const metadata: Metadata = { title: "Profilo" };

export default function ProfiloPage() {
  return (
    <PageContainer>
      <PageHeading title="Profilo" />
      <ComingSoonPanel icon={User} text="I profili giocatore arriveranno presto: iniziali, punteggi personali e gettoni guadagnati nei tornei." />
    </PageContainer>
  );
}
