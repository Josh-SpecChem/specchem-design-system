import React from 'react';
import AboutHero from '@/components/AboutHero';
import CompanyStory from '@/components/CompanyStory';
import CompanyStats from '@/components/CompanyStats';
import LeadershipTeam from '@/components/LeadershipTeam';
import CompanyValues from '@/components/CompanyValues';
import GlobalPresence from '@/components/GlobalPresence';
import Sustainability from '@/components/Sustainability';
import CompanyTimeline from '@/components/CompanyTimeline';

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <CompanyStory />
      <CompanyStats />
      <LeadershipTeam />
      <CompanyValues />
      <GlobalPresence />
      <Sustainability />
      <CompanyTimeline />
    </>
  );
}
