"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp,
  Users,
  Globe,
  Award,
  Target,
  Calendar,
  MapPin,
  Building,
  Zap,
  CheckCircle,
  Star,
  ArrowUp
} from 'lucide-react';

const keyMetrics = [
  {
    category: "Experience & Heritage",
    stats: [
      { value: "45+", label: "Years of Excellence", description: "Serving the infrastructure industry since 1979", icon: Calendar, color: "blue" },
      { value: "25,000+", label: "Projects Completed", description: "From small repairs to major infrastructure", icon: Building, color: "green" },
      { value: "1,200+", label: "Team Members", description: "Dedicated professionals worldwide", icon: Users, color: "purple" }
    ]
  },
  {
    category: "Global Reach",
    stats: [
      { value: "48", label: "Countries Served", description: "Delivering solutions worldwide", icon: Globe, color: "blue" },
      { value: "500+", label: "Distribution Centers", description: "Strategic locations for rapid delivery", icon: MapPin, color: "orange" },
      { value: "98%", label: "On-Time Delivery", description: "Reliable supply chain performance", icon: TrendingUp, color: "green" }
    ]
  },
  {
    category: "Innovation & Quality",
    stats: [
      { value: "150+", label: "Product Solutions", description: "Comprehensive product portfolio", icon: Zap, color: "purple" },
      { value: "25+", label: "Patents & Formulations", description: "Proprietary innovations", icon: Award, color: "blue" },
      { value: "99.7%", label: "Quality Rating", description: "Customer satisfaction score", icon: Star, color: "yellow" }
    ]
  },
  {
    category: "Training & Certification",
    stats: [
      { value: "12,000+", label: "Professionals Trained", description: "Through SpecMasters program", icon: Users, color: "green" },
      { value: "95%", label: "Certification Pass Rate", description: "Industry-leading training success", icon: CheckCircle, color: "green" },
      { value: "24/7", label: "Technical Support", description: "Always available when you need us", icon: Target, color: "blue" }
    ]
  }
];

const performanceHighlights = [
  {
    title: "Market Leadership",
    value: "Top 3",
    description: "Leading specialty chemical supplier in North America",
    trend: "+15%",
    trendLabel: "vs. last year"
  },
  {
    title: "Customer Retention",
    value: "96%",
    description: "Long-term partnerships with satisfied customers",
    trend: "+3%",
    trendLabel: "improvement"
  },
  {
    title: "Innovation Investment",
    value: "12%",
    description: "Of revenue invested in R&D and product development",
    trend: "+2%",
    trendLabel: "increased investment"
  },
  {
    title: "Sustainability Score",
    value: "A+",
    description: "Environmental responsibility and carbon reduction",
    trend: "NEW",
    trendLabel: "certification"
  }
];

const getColorClasses = (color: string) => {
  const colors = {
    blue: {
      bg: "bg-blue-100",
      text: "text-blue-600",
      badge: "bg-blue-600"
    },
    green: {
      bg: "bg-green-100",
      text: "text-green-600",
      badge: "bg-green-600"
    },
    purple: {
      bg: "bg-purple-100",
      text: "text-purple-600",
      badge: "bg-purple-600"
    },
    orange: {
      bg: "bg-orange-100",
      text: "text-orange-600",
      badge: "bg-orange-600"
    },
    yellow: {
      bg: "bg-yellow-100",
      text: "text-yellow-600",
      badge: "bg-yellow-600"
    }
  };
  return colors[color as keyof typeof colors] || colors.blue;
};

export default function CompanyStats() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            Company Performance
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Numbers That Define Our Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Four decades of consistent growth, innovation, and customer success across 
            every metric that matters in infrastructure solutions.
          </p>
        </div>

        {/* Key Metrics by Category */}
        <div className="max-w-7xl mx-auto mb-20">
          {keyMetrics.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {category.category}
                </h3>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {category.stats.map((stat, index) => {
                  const colorClasses = getColorClasses(stat.color);
                  return (
                    <Card key={index} className="hover:shadow-lg transition-smooth text-center">
                      <CardContent className="p-8">
                        <div className={`w-16 h-16 ${colorClasses.bg} rounded-full flex items-center justify-center mx-auto mb-4`}>
                          <stat.icon className={`w-8 h-8 ${colorClasses.text}`} />
                        </div>
                        <div className="text-4xl font-bold text-gray-900 mb-2">
                          {stat.value}
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">
                          {stat.label}
                        </h4>
                        <p className="text-gray-600 text-sm">
                          {stat.description}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Performance Highlights */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Performance Highlights
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Key performance indicators that demonstrate our continued growth and market leadership.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceHighlights.map((highlight, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg text-center">
                    {highlight.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {highlight.value}
                  </div>
                  <p className="text-gray-600 text-sm mb-4">
                    {highlight.description}
                  </p>
                  <div className="flex items-center justify-center gap-1">
                    <ArrowUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-green-600">
                      {highlight.trend}
                    </span>
                    <span className="text-sm text-gray-500">
                      {highlight.trendLabel}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Statistical Overview */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white border-none shadow-xl">
            <CardContent className="p-8 lg:p-12">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  By the Numbers: Our Impact
                </h3>
                <p className="text-gray-600">
                  Every statistic represents real projects, real partnerships, and real results 
                  for our customers across the globe.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Annual Revenue Growth</span>
                    <span className="font-bold text-green-600">+18%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Customer Satisfaction</span>
                    <span className="font-bold text-blue-600">98.5%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">On-Time Project Delivery</span>
                    <span className="font-bold text-green-600">97.8%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Technical Support Resolution</span>
                    <span className="font-bold text-purple-600">4.2 hrs avg</span>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Safety Incident Rate</span>
                    <span className="font-bold text-green-600">0.12%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Product Defect Rate</span>
                    <span className="font-bold text-green-600">0.03%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Employee Retention</span>
                    <span className="font-bold text-blue-600">94%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Carbon Footprint Reduction</span>
                    <span className="font-bold text-green-600">-22%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
