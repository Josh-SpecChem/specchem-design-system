import ResourcesHero from "@/components/ResourcesHero";
import ResourceCategories from "@/components/ResourceCategories";
import FeaturedResources from "@/components/FeaturedResources";
import ResourceLibrary from "@/components/ResourceLibrary";
import NewsletterSignup from "@/components/NewsletterSignup";
import CTABand from "@/components/CTABand";

export default function ResourcesPage() {
  return (
    <>
      <ResourcesHero />
      <ResourceCategories />
      <FeaturedResources />
      <ResourceLibrary />
      <NewsletterSignup />
      <CTABand />
    </>
  );
}
