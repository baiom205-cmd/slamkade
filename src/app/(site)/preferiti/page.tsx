import type { Metadata } from "next";
import { Heart } from "lucide-react";
import { PageContainer, PageHeading } from "@/components/site/page-heading";
import { ComingSoonPanel } from "@/components/site/coming-soon-panel";

export const metadata: Metadata = { title: "Preferiti" };

export default function PreferitiPage() {
  return (
    <PageContainer>
      <PageHeading title="Preferiti" />
      <ComingSoonPanel icon={Heart} text="Presto potrai salvare i tuoi cabinati preferiti con il tuo profilo SlamKade." />
    </PageContainer>
  );
}
