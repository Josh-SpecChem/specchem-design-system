import ProductCategoryHero from "@/components/ProductCategoryHero";
import ProductGrid from "@/components/ProductGrid";
import ApplicationGuide from "@/components/ApplicationGuide";
import RelatedResources from "@/components/RelatedResources";
import CTABand from "@/components/CTABand";

export default function ProductsPage() {
  return (
    <>
      <ProductCategoryHero 
        category="Concrete Curing & Sealing"
        title="Professional Curing & Sealing Solutions"
        description="Professional-grade solutions for optimal concrete performance and longevity. Our comprehensive line includes DOT-approved products for critical infrastructure projects."
        features={[
          "Single-step application saves time and labor",
          "DOT approved formulations available", 
          "VOC compliant options for environmental regulations",
          "Proven performance in harsh conditions"
        ]}
        applications={["Bridge Decks", "Parking Structures", "Industrial Floors", "Sidewalks", "Highway Construction"]}
      />
      <ProductGrid />
      <ApplicationGuide />
      <RelatedResources />
      <CTABand />
    </>
  );
}
