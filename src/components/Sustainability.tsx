"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Leaf,
  Recycle,
  Zap,
  Target,
  Globe,
  Award,
  TrendingUp,
  Users,
  CheckCircle,
  Star,
  ArrowRight,
  TreePine,
  Droplets,
  Wind
} from 'lucide-react';

const sustainabilityPillars = [
  {
    title: "Environmental Stewardship",
    subtitle: "Protecting Our Planet",
    description: "We're committed to minimizing our environmental impact through sustainable practices, green innovations, and responsible resource management.",
    icon: Leaf,
    color: "green",
    initiatives: [
      "Carbon neutral operations by 2030",
      "Renewable energy transition",
      "Waste reduction and circular economy",
      "Water conservation programs"
    ],
    currentProgress: "65% carbon reduction achieved"
  },
  {
    title: "Sustainable Innovation",
    subtitle: "Green Product Development",
    description: "Our R&D teams prioritize developing eco-friendly formulations that deliver superior performance while reducing environmental impact.",
    icon: Zap,
    color: "blue",
    initiatives: [
      "Bio-based product formulations",
      "Reduced VOC emissions",
      "Recyclable packaging solutions",
      "Energy-efficient manufacturing"
    ],
    currentProgress: "25+ green products in portfolio"
  },
  {
    title: "Social Responsibility",
    subtitle: "Community Investment",
    description: "We believe in giving back to the communities where we operate through education, infrastructure support, and social development programs.",
    icon: Users,
    color: "purple",
    initiatives: [
      "Educational scholarships and programs",
      "Local infrastructure improvements",
      "Community volunteer initiatives",
      "Supplier diversity programs"
    ],
    currentProgress: "$2M+ invested in communities annually"
  },
  {
    title: "Governance Excellence",
    subtitle: "Ethical Leadership",
    description: "Our governance framework ensures accountability, transparency, and ethical decision-making across all levels of the organization.",
    icon: Award,
    color: "orange",
    initiatives: [
      "Ethics and compliance training",
      "Supplier code of conduct",
      "Stakeholder engagement programs",
      "Sustainability reporting"
    ],
    currentProgress: "100% compliance record maintained"
  }
];

const environmentalMetrics = [
  {
    metric: "Carbon Footprint Reduction",
    value: "65%",
    target: "Carbon Neutral by 2030",
    description: "Comprehensive carbon reduction across all operations",
    icon: Globe,
    trend: "+12% vs. last year"
  },
  {
    metric: "Renewable Energy Usage",
    value: "78%",
    target: "100% Renewable by 2028",
    description: "Solar and wind power adoption across facilities",
    icon: Wind,
    trend: "+25% vs. last year"
  },
  {
    metric: "Waste Diversion Rate",
    value: "85%",
    target: "Zero Waste by 2030",
    description: "Waste reduction and recycling programs",
    icon: Recycle,
    trend: "+8% vs. last year"
  },
  {
    metric: "Water Conservation",
    value: "42%",
    target: "50% Reduction by 2030",
    description: "Water-efficient processes and recycling",
    icon: Droplets,
    trend: "+15% vs. last year"
  }
];

const sustainabilityPrograms = [
  {
    program: "Green Chemistry Initiative",
    description: "Developing environmentally safer chemical alternatives",
    impact: "15 bio-based products launched",
    timeline: "Ongoing since 2020",
    partners: ["University Research Labs", "Green Chemistry Institute"]
  },
  {
    program: "Circular Economy Project",
    description: "Closed-loop manufacturing and product lifecycle management",
    impact: "85% waste diversion achieved",
    timeline: "2022-2025 implementation",
    partners: ["Recycling Consortiums", "Packaging Suppliers"]
  },
  {
    program: "Community Infrastructure Fund",
    description: "Supporting sustainable infrastructure in underserved communities",
    impact: "$500K invested annually",
    timeline: "Established 2019",
    partners: ["Local Governments", "NGOs", "Community Organizations"]
  },
  {
    program: "Supplier Sustainability Partnership",
    description: "Collaborative sustainability improvements across supply chain",
    impact: "200+ suppliers engaged",
    timeline: "2021-ongoing",
    partners: ["Key Suppliers", "Industry Associations"]
  }
];

const recognitionAwards = [
  {
    award: "EPA Green Chemistry Award",
    year: "2023",
    category: "Small Business",
    description: "Recognition for innovative bio-based concrete additives"
  },
  {
    award: "Sustainability Leadership Award",
    year: "2023",
    category: "Manufacturing",
    description: "Industry recognition for comprehensive sustainability program"
  },
  {
    award: "Best Corporate Citizen",
    year: "2022",
    category: "Community Impact",
    description: "Local recognition for community investment and volunteer programs"
  },
  {
    award: "Carbon Reduction Excellence",
    year: "2022",
    category: "Environmental",
    description: "Achievement in measurable carbon footprint reduction"
  }
];

const getColorClasses = (color: string) => {
  const colors = {
    green: { bg: "bg-green-100", text: "text-green-600", border: "border-green-200" },
    blue: { bg: "bg-blue-100", text: "text-blue-600", border: "border-blue-200" },
    purple: { bg: "bg-purple-100", text: "text-purple-600", border: "border-purple-200" },
    orange: { bg: "bg-orange-100", text: "text-orange-600", border: "border-orange-200" }
  };
  return colors[color as keyof typeof colors] || colors.green;
};

export default function Sustainability() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-green-100 text-green-800">
            Sustainability & ESG
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Building a Sustainable Future
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our commitment to environmental stewardship, social responsibility, and governance excellence 
            drives sustainable innovation and creates lasting value for all stakeholders.
          </p>
        </div>

        {/* Sustainability Pillars */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="grid lg:grid-cols-2 gap-8">
            {sustainabilityPillars.map((pillar, index) => {
              const colorClasses = getColorClasses(pillar.color);
              return (
                <Card key={index} className={`hover:shadow-lg transition-smooth border-l-4 ${colorClasses.border}`}>
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className={`w-16 h-16 ${colorClasses.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <pillar.icon className={`w-8 h-8 ${colorClasses.text}`} />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-1">{pillar.title}</CardTitle>
                        <CardDescription className={`font-semibold ${colorClasses.text} mb-3`}>
                          {pillar.subtitle}
                        </CardDescription>
                        <p className="text-gray-700 leading-relaxed mb-4">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Key Initiatives */}
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-3">Key Initiatives:</h5>
                        <ul className="space-y-2">
                          {pillar.initiatives.map((initiative, initiativeIndex) => (
                            <li key={initiativeIndex} className="flex items-start gap-2 text-sm text-gray-700">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                              {initiative}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Progress */}
                      <div className={`${colorClasses.bg} rounded-lg p-4`}>
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className={`w-4 h-4 ${colorClasses.text}`} />
                          <span className="font-semibold text-gray-900">Current Progress</span>
                        </div>
                        <p className={`text-sm ${colorClasses.text} font-medium`}>
                          {pillar.currentProgress}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Environmental Metrics */}
        <div className="max-w-6xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Environmental Performance Metrics
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Transparent reporting of our environmental impact and progress toward 
              our 2030 sustainability goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {environmentalMetrics.map((metric, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <metric.icon className="w-6 h-6 text-green-600" />
                  </div>
                  
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {metric.value}
                  </div>
                  
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {metric.metric}
                  </h4>
                  
                  <p className="text-sm text-gray-600 mb-3">
                    {metric.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="text-xs text-blue-600 font-medium">
                      Target: {metric.target}
                    </div>
                    <div className="text-xs text-green-600 font-medium">
                      {metric.trend}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sustainability Programs */}
        <div className="max-w-6xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Active Sustainability Programs
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive programs addressing environmental, social, and governance 
              priorities across our global operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {sustainabilityPrograms.map((program, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Target className="w-5 h-5 text-green-600" />
                    </div>
                    {program.program}
                  </CardTitle>
                  <CardDescription>
                    {program.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-900">Impact:</span>
                        <p className="text-green-600">{program.impact}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-900">Timeline:</span>
                        <p className="text-gray-600">{program.timeline}</p>
                      </div>
                    </div>
                    
                    <div>
                      <span className="font-medium text-gray-900 text-sm">Key Partners:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {program.partners.map((partner, partnerIndex) => (
                          <Badge key={partnerIndex} variant="outline" className="text-xs">
                            {partner}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recognition & Awards */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Recognition & Awards
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              External validation of our sustainability efforts and commitment 
              to responsible business practices.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {recognitionAwards.map((recognition, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-bold text-gray-900">{recognition.award}</h4>
                        <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                          {recognition.year}
                        </Badge>
                      </div>
                      <p className="text-sm text-blue-600 font-medium mb-2">
                        {recognition.category}
                      </p>
                      <p className="text-gray-700 text-sm">
                        {recognition.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sustainability Commitment CTA */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white border-none">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <TreePine className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">
                Join Our Sustainability Journey
              </h3>
              
              <p className="text-xl mb-8 opacity-90 leading-relaxed max-w-2xl mx-auto">
                Together, we can build infrastructure that not only serves today&apos;s needs 
                but preserves opportunities for future generations. Partner with us in 
                creating a more sustainable tomorrow.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 focus-ring">
                  View Sustainability Report
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 focus-ring">
                  Partner with Us
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
