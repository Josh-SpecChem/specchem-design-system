import CaseStudiesHero from "@/components/CaseStudiesHero";
import ProjectFilters from "@/components/ProjectFilters";
import CaseStudyGrid from "@/components/CaseStudyGrid";
import SuccessMetrics from "@/components/SuccessMetrics";
import FeaturedProjects from "@/components/FeaturedProjects";
import CTABand from "@/components/CTABand";

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />
      <ProjectFilters />
      <FeaturedProjects />
      <CaseStudyGrid />
      <SuccessMetrics />
      <CTABand />
    </>
  );
}
