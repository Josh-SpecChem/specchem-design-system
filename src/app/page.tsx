import Hero from "@/components/Hero";
import KPIStrip from "@/components/KPIStrip";
import ProductEntry from "@/components/ProductEntry";
import ApplicationCenter from "@/components/ApplicationCenter";
import SpecifierPanel from "@/components/SpecifierPanel";
import SDSFastFind from "@/components/SDSFastFind";
import CaseStudies from "@/components/CaseStudies";
import TrainingEvents from "@/components/TrainingEvents";
import ResourcesPreview from "@/components/ResourcesPreview";
import FindRep from "@/components/FindRep";
import CTABand from "@/components/CTABand";

export default function Home() {
  return (
    <>
      <Hero />
      <KPIStrip />
      <ProductEntry />
      <ApplicationCenter />
      <SpecifierPanel />
      <SDSFastFind />
      <CaseStudies />
      <TrainingEvents />
      <ResourcesPreview />
      <FindRep />
      <CTABand />
    </>
  );
}
