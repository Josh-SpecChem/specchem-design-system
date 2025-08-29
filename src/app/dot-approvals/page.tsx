import DOTApprovalsHero from "@/components/DOTApprovalsHero";
import StateSelector from "@/components/StateSelector";
import ApprovedProductsGrid from "@/components/ApprovedProductsGrid";
import DOTSpecifications from "@/components/DOTSpecifications";
import CTABand from "@/components/CTABand";

export default function DOTApprovalsPage() {
  return (
    <>
      <DOTApprovalsHero />
      <StateSelector />
      <ApprovedProductsGrid />
      <DOTSpecifications />
      <CTABand />
    </>
  );
}
