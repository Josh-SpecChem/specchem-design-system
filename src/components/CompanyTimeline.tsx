"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calendar,
  Building,
  Users,
  Award,
  Lightbulb,
  TrendingUp,
  Globe,
  Target,
  CheckCircle,
  Star,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Handshake
} from 'lucide-react';

const timelineEvents = [
  {
    year: "1979",
    quarter: "Q3",
    title: "Company Founded",
    description: "SpecChem established in Cleveland, Ohio as a specialty chemical supplier for the construction industry",
    category: "Foundation",
    impact: "Launched first product line",
    keyFigures: ["Company Founders"],
    milestone: true
  },
  {
    year: "1982",
    quarter: "Q2",
    title: "First Major Contract",
    description: "Secured first major infrastructure contract with Ohio Department of Transportation",
    category: "Growth",
    impact: "Established DOT relationships",
    keyFigures: ["Sales Team"],
    milestone: false
  },
  {
    year: "1985",
    quarter: "Q4",
    title: "Product Innovation Breakthrough",
    description: "Developed revolutionary structural glazing compound for high-rise construction",
    category: "Innovation",
    impact: "Industry recognition and patent",
    keyFigures: ["R&D Team"],
    milestone: true
  },
  {
    year: "1990",
    quarter: "Q1",
    title: "Regional Expansion",
    description: "Opened first distribution center outside Ohio, expanding to serve the Midwest",
    category: "Expansion",
    impact: "Doubled market coverage",
    keyFigures: ["Operations Team"],
    milestone: false
  },
  {
    year: "1995",
    quarter: "Q3",
    title: "Quality Certification",
    description: "Achieved ISO 9001 certification, setting new industry standards for quality",
    category: "Quality",
    impact: "Industry-leading quality processes",
    keyFigures: ["Quality Assurance Team"],
    milestone: true
  },
  {
    year: "1998",
    quarter: "Q2",
    title: "Government Partnerships",
    description: "Became preferred supplier for multiple state departments of transportation",
    category: "Partnership",
    impact: "Secured long-term government contracts",
    keyFigures: ["Business Development"],
    milestone: false
  },
  {
    year: "2001",
    quarter: "Q4",
    title: "Technology Investment",
    description: "Invested $5M in advanced manufacturing and testing facilities",
    category: "Investment",
    impact: "Enhanced production capabilities",
    keyFigures: ["Executive Team"],
    milestone: true
  },
  {
    year: "2005",
    quarter: "Q1",
    title: "International Launch",
    description: "Expanded operations internationally, entering Canadian and European markets",
    category: "Global",
    impact: "International presence established",
    keyFigures: ["Global Expansion Team"],
    milestone: true
  },
  {
    year: "2008",
    quarter: "Q3",
    title: "Economic Resilience",
    description: "Maintained growth during economic downturn through strategic diversification",
    category: "Resilience",
    impact: "Proved business model stability",
    keyFigures: ["Leadership Team"],
    milestone: false
  },
  {
    year: "2012",
    quarter: "Q2",
    title: "SpecMasters Program Launch",
    description: "Introduced comprehensive training and certification program for professionals",
    category: "Education",
    impact: "12,000+ professionals trained to date",
    keyFigures: ["Training & Development"],
    milestone: true
  },
  {
    year: "2015",
    quarter: "Q4",
    title: "Sustainability Initiative",
    description: "Launched comprehensive environmental responsibility program",
    category: "Sustainability",
    impact: "Carbon reduction goals established",
    keyFigures: ["Sustainability Team"],
    milestone: false
  },
  {
    year: "2018",
    quarter: "Q1",
    title: "Digital Transformation",
    description: "Implemented digital tools and customer portal for enhanced service delivery",
    category: "Technology",
    impact: "Improved customer experience",
    keyFigures: ["Digital Innovation Team"],
    milestone: true
  },
  {
    year: "2020",
    quarter: "Q2",
    title: "Pandemic Response",
    description: "Adapted operations to support essential infrastructure during COVID-19",
    category: "Adaptation",
    impact: "Maintained critical supply chains",
    keyFigures: ["Crisis Response Team"],
    milestone: false
  },
  {
    year: "2022",
    quarter: "Q3",
    title: "Carbon Neutral Commitment",
    description: "Announced commitment to achieve carbon neutrality by 2030",
    category: "Environment",
    impact: "65% carbon reduction achieved",
    keyFigures: ["Environmental Team"],
    milestone: true
  },
  {
    year: "2024",
    quarter: "Q1",
    title: "AI Integration",
    description: "Integrated artificial intelligence into product development and customer service",
    category: "Innovation",
    impact: "Enhanced efficiency and capabilities",
    keyFigures: ["Technology Team"],
    milestone: false
  }
];

const decadeHighlights = [
  {
    decade: "1980s",
    title: "Foundation & Growth",
    description: "Establishing roots and building the foundation for future expansion",
    keyAchievements: ["Company founded", "First DOT contracts", "Initial product innovations"],
    teamGrowth: "5 to 25 employees",
    color: "blue"
  },
  {
    decade: "1990s",
    title: "Regional Expansion",
    description: "Expanding beyond Ohio and establishing quality leadership",
    keyAchievements: ["Multi-state presence", "ISO 9001 certification", "Quality leadership"],
    teamGrowth: "25 to 150 employees",
    color: "green"
  },
  {
    decade: "2000s",
    title: "National & International",
    description: "Scaling operations nationally and launching international presence",
    keyAchievements: ["International expansion", "Advanced facilities", "Technology investment"],
    teamGrowth: "150 to 500 employees",
    color: "purple"
  },
  {
    decade: "2010s",
    title: "Innovation & Education",
    description: "Leading industry innovation and professional development",
    keyAchievements: ["SpecMasters program", "Digital transformation", "Sustainability focus"],
    teamGrowth: "500 to 1,000 employees",
    color: "orange"
  },
  {
    decade: "2020s",
    title: "Sustainable Future",
    description: "Pioneering sustainability and next-generation technologies",
    keyAchievements: ["Carbon neutral commitment", "AI integration", "Global leadership"],
    teamGrowth: "1,000 to 1,200+ employees",
    color: "red"
  }
];

const getCategoryIcon = (category: string) => {
  const icons = {
    Foundation: Building,
    Growth: TrendingUp,
    Innovation: Lightbulb,
    Expansion: Globe,
    Quality: Award,
    Partnership: Handshake,
    Investment: Target,
    Global: Globe,
    Resilience: CheckCircle,
    Education: GraduationCap,
    Sustainability: Star,
    Technology: Briefcase,
    Adaptation: Users,
    Environment: Star
  };
  return icons[category as keyof typeof icons] || CheckCircle;
};

const getCategoryColor = (category: string) => {
  const colors = {
    Foundation: "bg-blue-100 text-blue-600",
    Growth: "bg-green-100 text-green-600",
    Innovation: "bg-orange-100 text-orange-600",
    Expansion: "bg-purple-100 text-purple-600",
    Quality: "bg-red-100 text-red-600",
    Partnership: "bg-blue-100 text-blue-600",
    Investment: "bg-green-100 text-green-600",
    Global: "bg-purple-100 text-purple-600",
    Resilience: "bg-orange-100 text-orange-600",
    Education: "bg-blue-100 text-blue-600",
    Sustainability: "bg-green-100 text-green-600",
    Technology: "bg-purple-100 text-purple-600",
    Adaptation: "bg-orange-100 text-orange-600",
    Environment: "bg-green-100 text-green-600"
  };
  return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-600";
};

const getDecadeColorClasses = (color: string) => {
  const colors = {
    blue: { bg: "bg-blue-100", text: "text-blue-600", border: "border-blue-200" },
    green: { bg: "bg-green-100", text: "text-green-600", border: "border-green-200" },
    purple: { bg: "bg-purple-100", text: "text-purple-600", border: "border-purple-200" },
    orange: { bg: "bg-orange-100", text: "text-orange-600", border: "border-orange-200" },
    red: { bg: "bg-red-100", text: "text-red-600", border: "border-red-200" }
  };
  return colors[color as keyof typeof colors] || colors.blue;
};

export default function CompanyTimeline() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            Company Timeline
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            45+ Years of Innovation & Growth
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From a small specialty chemical company in Cleveland to a global leader in infrastructure solutions, 
            explore the key moments that shaped our journey and defined our commitment to excellence.
          </p>
        </div>

        {/* Decade Highlights */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Decades of Progress</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Each decade brought new challenges, innovations, and growth milestones 
              that strengthened our position as an industry leader.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {decadeHighlights.map((decade, index) => {
              const colorClasses = getDecadeColorClasses(decade.color);
              return (
                <Card key={index} className={`hover:shadow-lg transition-smooth border-l-4 ${colorClasses.border}`}>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Calendar className={`w-5 h-5 ${colorClasses.text}`} />
                      {decade.decade}
                    </CardTitle>
                    <CardDescription className="font-semibold">
                      {decade.title}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-700 mb-4">
                      {decade.description}
                    </p>
                    
                    <div className="space-y-3">
                      <div>
                        <h5 className="font-medium text-gray-900 text-sm mb-2">Key Achievements:</h5>
                        <ul className="space-y-1">
                          {decade.keyAchievements.map((achievement, achievementIndex) => (
                            <li key={achievementIndex} className="text-xs text-gray-600 flex items-start gap-1">
                              <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0 mt-0.5" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className={`${colorClasses.bg} rounded-lg p-3`}>
                        <div className="text-xs font-medium text-gray-900 mb-1">Team Growth</div>
                        <div className={`text-xs font-semibold ${colorClasses.text}`}>
                          {decade.teamGrowth}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Detailed Timeline */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Detailed Company Timeline
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A comprehensive view of the milestones, innovations, and strategic decisions 
              that have shaped SpecChem&apos;s evolution over four decades.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 transform lg:-translate-x-0.5"></div>

            <div className="space-y-8">
              {timelineEvents.map((event, index) => {
                const CategoryIcon = getCategoryIcon(event.category);
                const categoryColorClass = getCategoryColor(event.category);
                
                return (
                  <div key={index} className={`relative flex items-start gap-6 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}>
                    {/* Timeline Node */}
                    <div className={`absolute left-4 lg:left-1/2 w-10 h-10 rounded-full flex items-center justify-center transform lg:-translate-x-1/2 z-10 ${
                      event.milestone ? 'bg-blue-600 ring-4 ring-blue-100' : 'bg-gray-400'
                    }`}>
                      <CategoryIcon className="w-5 h-5 text-white" />
                    </div>

                    {/* Content */}
                    <div className={`flex-1 ml-20 lg:ml-0 ${
                      index % 2 === 0 ? 'lg:pr-8 lg:text-right' : 'lg:pl-8'
                    }`}>
                      <Card className="hover:shadow-lg transition-smooth">
                        <CardContent className="p-6">
                          <div className="space-y-4">
                            <div className={`flex items-center gap-3 ${
                              index % 2 === 0 ? 'justify-start lg:justify-end' : 'justify-start'
                            }`}>
                              <Badge className="bg-gray-100 text-gray-800 text-sm font-bold">
                                {event.year} {event.quarter}
                              </Badge>
                              <Badge className={`text-xs ${categoryColorClass}`}>
                                {event.category}
                              </Badge>
                              {event.milestone && (
                                <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                                  <Star className="w-3 h-3 mr-1" />
                                  Milestone
                                </Badge>
                              )}
                            </div>
                            
                            <h4 className="text-xl font-bold text-gray-900">
                              {event.title}
                            </h4>
                            
                            <p className="text-gray-700 leading-relaxed">
                              {event.description}
                            </p>
                            
                            <div className="grid md:grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="font-medium text-gray-900">Impact:</span>
                                <p className="text-blue-600">{event.impact}</p>
                              </div>
                              <div>
                                <span className="font-medium text-gray-900">Key Contributors:</span>
                                <p className="text-gray-600">{event.keyFigures.join(", ")}</p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Spacer for alternating layout */}
                    <div className="flex-1 hidden lg:block"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Future Vision */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white border-none">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">
                The Next Chapter Begins
              </h3>
              
              <p className="text-xl mb-8 opacity-90 leading-relaxed max-w-2xl mx-auto">
                As we look toward the future, our commitment to innovation, sustainability, 
                and partnership continues to drive us forward. The best chapters of our 
                story are yet to be written.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 focus-ring">
                  Join Our Journey
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
                  View Future Projects
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
