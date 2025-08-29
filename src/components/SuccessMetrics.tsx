"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp,
  DollarSign,
  Clock,
  Award,
  Target,
  CheckCircle,
  Users,
  Building,
  Globe,
  Shield,
  Zap,
  Trophy,
  ArrowUp,
  ArrowDown,
  Minus,
  BarChart3,
  PieChart,
  TrendingDown,
  Calendar,
  MapPin,
  Star
} from 'lucide-react';

const overallMetrics = {
  projectsCompleted: 267,
  totalValue: "$2.84B",
  avgSavings: "28%",
  satisfactionRate: "98.2%",
  onTimeDelivery: "94%",
  safetyRecord: "Zero incidents",
  repeatClients: "89%",
  avgProjectDuration: "14.2 months"
};

const performanceCategories = [
  {
    title: "Cost Performance",
    description: "Average cost savings across all project types",
    metrics: [
      { label: "Highway/Bridge", value: "32%", trend: "up", color: "green" },
      { label: "Aviation", value: "28%", trend: "up", color: "green" },
      { label: "Marine/Port", value: "35%", trend: "up", color: "green" },
      { label: "Industrial", value: "24%", trend: "stable", color: "blue" },
      { label: "Transit/Rail", value: "29%", trend: "up", color: "green" }
    ],
    icon: DollarSign,
    bgColor: "bg-green-50",
    iconColor: "text-green-600"
  },
  {
    title: "Timeline Performance", 
    description: "Project completion vs. original schedule",
    metrics: [
      { label: "Early Completion", value: "42%", trend: "up", color: "green" },
      { label: "On Schedule", value: "52%", trend: "stable", color: "blue" },
      { label: "Slight Delay (<30 days)", value: "5%", trend: "down", color: "yellow" },
      { label: "Significant Delay", value: "1%", trend: "down", color: "red" },
      { label: "Avg. Time Saved", value: "3.2 weeks", trend: "up", color: "green" }
    ],
    icon: Clock,
    bgColor: "bg-blue-50", 
    iconColor: "text-blue-600"
  },
  {
    title: "Quality & Satisfaction",
    description: "Client satisfaction and performance ratings",
    metrics: [
      { label: "Overall Satisfaction", value: "4.8/5", trend: "up", color: "green" },
      { label: "Would Recommend", value: "97%", trend: "stable", color: "green" },
      { label: "Exceeded Expectations", value: "76%", trend: "up", color: "green" },
      { label: "Quality Score", value: "94.2%", trend: "up", color: "green" },
      { label: "Warranty Claims", value: "0.3%", trend: "down", color: "green" }
    ],
    icon: Award,
    bgColor: "bg-yellow-50",
    iconColor: "text-yellow-600"
  },
  {
    title: "Regional Performance",
    description: "Success metrics by geographic region",
    metrics: [
      { label: "Northeast", value: "96% success", trend: "up", color: "green" },
      { label: "Southeast", value: "97% success", trend: "up", color: "green" },
      { label: "Midwest", value: "95% success", trend: "stable", color: "green" },
      { label: "West Coast", value: "98% success", trend: "up", color: "green" },
      { label: "Southwest", value: "94% success", trend: "up", color: "green" }
    ],
    icon: MapPin,
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600"
  }
];

const industryBenchmarks = [
  {
    metric: "Cost Overruns",
    industry: "15-25%",
    specChem: "4.2%",
    improvement: "Better by 83%",
    icon: DollarSign
  },
  {
    metric: "Schedule Delays", 
    industry: "20-40%",
    specChem: "6%",
    improvement: "Better by 70%",
    icon: Clock
  },
  {
    metric: "Client Satisfaction",
    industry: "3.2/5",
    specChem: "4.8/5",
    improvement: "50% higher",
    icon: Star
  },
  {
    metric: "Safety Incidents",
    industry: "2.1 per 100k hours", 
    specChem: "0.1 per 100k hours",
    improvement: "95% reduction",
    icon: Shield
  }
];

const yearlyTrends = [
  { year: "2020", projects: 42, value: "$485M", satisfaction: "96.1%", savings: "24%" },
  { year: "2021", projects: 51, value: "$627M", satisfaction: "96.8%", savings: "26%" },
  { year: "2022", projects: 64, value: "$742M", satisfaction: "97.4%", savings: "27%" },
  { year: "2023", projects: 73, value: "$891M", satisfaction: "97.9%", savings: "28%" },
  { year: "2024", projects: 86, value: "$1.12B", satisfaction: "98.2%", savings: "30%" }
];

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'up':
      return <ArrowUp className="w-3 h-3 text-green-500" />;
    case 'down':
      return <ArrowDown className="w-3 h-3 text-red-500" />;
    case 'stable':
      return <Minus className="w-3 h-3 text-blue-500" />;
    default:
      return null;
  }
};

const getMetricColor = (color: string) => {
  const colors = {
    green: "text-green-600",
    blue: "text-blue-600", 
    yellow: "text-yellow-600",
    red: "text-red-600",
    purple: "text-purple-600"
  };
  return colors[color as keyof typeof colors] || "text-gray-600";
};

export default function SuccessMetrics() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Success Metrics & Performance Analysis
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive data-driven insights into project outcomes, client satisfaction, 
            and performance benchmarks across our complete portfolio.
          </p>
        </div>

        {/* Overall Performance Dashboard */}
        <div className="max-w-7xl mx-auto mb-16">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                Portfolio Overview Dashboard
              </CardTitle>
              <CardDescription>
                Key performance indicators across all completed projects (2020-2024)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {Object.entries(overallMetrics).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                      {value}
                    </div>
                    <div className="text-sm text-gray-600 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Categories */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="grid lg:grid-cols-2 gap-8">
            {performanceCategories.map((category, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader className={`${category.bgColor} border-b`}>
                  <CardTitle className="flex items-center gap-3">
                    <div className={`p-2 bg-white rounded-lg ${category.iconColor}`}>
                      <category.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
                      <p className="text-sm text-gray-600 font-normal">{category.description}</p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {category.metrics.map((metric, metricIndex) => (
                      <div key={metricIndex} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{metric.label}</span>
                        <div className="flex items-center gap-2">
                          <span className={`font-semibold ${getMetricColor(metric.color)}`}>
                            {metric.value}
                          </span>
                          {getTrendIcon(metric.trend)}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Industry Benchmarks */}
        <div className="max-w-7xl mx-auto mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-600" />
                Industry Benchmark Comparison
              </CardTitle>
              <CardDescription>
                How SpecChem performance compares to industry standards
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {industryBenchmarks.map((benchmark, index) => (
                  <div key={index} className="text-center space-y-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto">
                      <benchmark.icon className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{benchmark.metric}</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Industry:</span>
                          <span className="text-red-600 font-medium">{benchmark.industry}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">SpecChem:</span>
                          <span className="text-green-600 font-medium">{benchmark.specChem}</span>
                        </div>
                        <div className="pt-2 border-t">
                          <Badge className="bg-green-100 text-green-800 text-xs">
                            {benchmark.improvement}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 5-Year Trends */}
        <div className="max-w-7xl mx-auto mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                5-Year Performance Trends
              </CardTitle>
              <CardDescription>
                Year-over-year growth in key performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Year</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-900">Projects</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-900">Total Value</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-900">Satisfaction</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-900">Avg Savings</th>
                    </tr>
                  </thead>
                  <tbody>
                    {yearlyTrends.map((year, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium text-gray-900">{year.year}</td>
                        <td className="text-right py-3 px-4 text-gray-700">{year.projects}</td>
                        <td className="text-right py-3 px-4 text-gray-700">{year.value}</td>
                        <td className="text-right py-3 px-4">
                          <Badge variant="outline" className="text-green-700 border-green-200">
                            {year.satisfaction}
                          </Badge>
                        </td>
                        <td className="text-right py-3 px-4">
                          <Badge className="bg-blue-100 text-blue-800">
                            {year.savings}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Insights & Achievements */}
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cost Leadership */}
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <DollarSign className="w-5 h-5" />
                  Cost Leadership
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-green-700">Total Savings Generated:</span>
                    <span className="font-semibold text-green-900">$847M</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-green-700">Average Project Savings:</span>
                    <span className="font-semibold text-green-900">28.4%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-green-700">Best Performance:</span>
                    <span className="font-semibold text-green-900">45% savings</span>
                  </div>
                </div>
                <div className="pt-3 border-t border-green-200">
                  <p className="text-xs text-green-700">
                    Consistently delivering below-budget solutions while exceeding performance specifications.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Schedule Excellence */}
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-800">
                  <Clock className="w-5 h-5" />
                  Schedule Excellence
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-700">On-Time Delivery:</span>
                    <span className="font-semibold text-blue-900">94%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-700">Early Completions:</span>
                    <span className="font-semibold text-blue-900">42%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-700">Average Time Saved:</span>
                    <span className="font-semibold text-blue-900">3.2 weeks</span>
                  </div>
                </div>
                <div className="pt-3 border-t border-blue-200">
                  <p className="text-xs text-blue-700">
                    Proactive project management and efficient installation processes minimize delays.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quality Assurance */}
            <Card className="border-yellow-200 bg-yellow-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-yellow-800">
                  <Award className="w-5 h-5" />
                  Quality Assurance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-yellow-700">Client Satisfaction:</span>
                    <span className="font-semibold text-yellow-900">98.2%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-yellow-700">Warranty Claims:</span>
                    <span className="font-semibold text-yellow-900">&lt;0.3%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-yellow-700">Repeat Business:</span>
                    <span className="font-semibold text-yellow-900">89%</span>
                  </div>
                </div>
                <div className="pt-3 border-t border-yellow-200">
                  <p className="text-xs text-yellow-700">
                    Rigorous quality control and long-term performance validation ensure lasting results.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-7xl mx-auto mt-16 text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Experience These Results?
              </h3>
              <p className="text-xl mb-6 opacity-90">
                Join hundreds of successful clients who have achieved exceptional outcomes with SpecChem.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 focus-ring">
                  Request Project Analysis
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
                  Download Performance Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
