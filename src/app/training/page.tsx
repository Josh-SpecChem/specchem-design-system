import React from 'react';
import TrainingHero from '@/components/TrainingHero';
import UpcomingEvents from '@/components/UpcomingEvents';
import CertificationPrograms from '@/components/CertificationPrograms';
import OnDemandLearning from '@/components/OnDemandLearning';
import TrainingResources from '@/components/TrainingResources';
import SpecMastersNetwork from '@/components/SpecMastersNetwork';

export default function TrainingPage() {
  return (
    <div className="min-h-screen bg-white">
      <TrainingHero />
      <UpcomingEvents />
      <CertificationPrograms />
      <OnDemandLearning />
      <TrainingResources />
      <SpecMastersNetwork />
    </div>
  );
}
