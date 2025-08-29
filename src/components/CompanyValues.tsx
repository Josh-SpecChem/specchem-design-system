"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Heart,
  Shield,
  Lightbulb,
  Users,
  Target,
  Award,
  CheckCircle,
  Star,
  ArrowRight,
  Zap,
  Globe,
  Handshake
} from 'lucide-react';

const coreValues = [
  {
    title: "Safety First",
    subtitle: "Uncompromising Commitment",
    description: "Safety is not just a priority—it's our foundation. Every decision, every product, every project begins with the question: 'Is this safe for everyone involved?'",
    icon: Shield,
    color: "red",
    principles: [
      "Zero harm to people and environment",
      "Rigorous safety protocols and training",
      "Continuous safety improvement initiatives",
      "Industry-leading safety record"
    ],
    metrics: "0.12% incident rate (99% below industry average)"
  },
  {
    title: "Innovation Excellence",
    subtitle: "Pioneering Solutions",
    description: "            We don&apos;t just work for our clients – we&apos;re invested in their success.",
    icon: Lightbulb,
    color: "orange",
    principles: [
      "Continuous research and development",
      "Customer-driven innovation process",
      "Collaborative partnerships with experts",
      "Investment in cutting-edge technology"
    ],
    metrics: "25+ patents and proprietary formulations"
  },
  {
    title: "Customer Partnership",
    subtitle: "Your Success is Our Success",
    description: "We don't just serve customers—we partner with them. Every relationship is built on trust, expertise, and a shared commitment to project success.",
    icon: Handshake,
    color: "blue",
    principles: [
      "Deep understanding of customer needs",
      "Proactive support and guidance",
      "Long-term relationship building",
      "Exceeding expectations consistently"
    ],
    metrics: "98.5% customer satisfaction, 96% retention rate"
  },
  {
    title: "Quality Assurance",
    subtitle: "Excellence in Every Detail",
    description: "Quality isn't an accident—it's the result of systematic processes, rigorous testing, and an unwavering commitment to excellence in everything we do.",
    icon: Award,
    color: "green",
    principles: [
      "Rigorous quality control processes",
      "Continuous improvement methodologies",
      "ISO 9001 certified operations",
      "Zero-defect manufacturing goals"
    ],
    metrics: "99.7% quality rating, 0.03% defect rate"
  },
  {
    title: "Team Excellence",
    subtitle: "Empowering Our People",
    description: "Our greatest asset is our people. We invest in their growth, celebrate their achievements, and create an environment where everyone can thrive.",
    icon: Users,
    color: "purple",
    principles: [
      "Continuous learning and development",
      "Diversity, equity, and inclusion",
      "Recognition and career advancement",
      "Work-life balance and wellbeing"
    ],
    metrics: "94% employee retention, 4.8/5 satisfaction score"
  },
  {
    title: "Integrity Always",
    subtitle: "Doing What's Right",
    description: "Integrity guides every decision we make. We are honest, transparent, and ethical in all our dealings, building trust that lasts generations.",
    icon: Heart,
    color: "pink",
    principles: [
      "Transparent business practices",
      "Ethical decision-making framework",
      "Accountability at all levels",
      "Building trust through actions"
    ],
    metrics: "100% compliance record, ethical leadership awards"
  }
];

const valueImpact = [
  {
    title: "Customer Impact",
    description: "How our values translate to customer success",
    examples: [
      "24/7 technical support availability",
      "Proactive project consultation",
      "Custom solution development",
      "Risk mitigation and prevention"
    ]
  },
  {
    title: "Industry Impact",
    description: "Leading positive change in our sector",
    examples: [
      "Setting new safety standards",
      "Advancing sustainable practices",
      "Knowledge sharing and education",
      "Collaborative industry initiatives"
    ]
  },
  {
    title: "Community Impact",
    description: "Contributing to the communities we serve",
    examples: [
      "Local economic development",
      "Educational partnerships",
      "Environmental stewardship",
      "Infrastructure improvement projects"
    ]
  }
];

const getColorClasses = (color: string) => {
  const colors = {
    red: { bg: "bg-red-100", text: "text-red-600", border: "border-red-200" },
    orange: { bg: "bg-orange-100", text: "text-orange-600", border: "border-orange-200" },
    blue: { bg: "bg-blue-100", text: "text-blue-600", border: "border-blue-200" },
    green: { bg: "bg-green-100", text: "text-green-600", border: "border-green-200" },
    purple: { bg: "bg-purple-100", text: "text-purple-600", border: "border-purple-200" },
    pink: { bg: "bg-pink-100", text: "text-pink-600", border: "border-pink-200" }
  };
  return colors[color as keyof typeof colors] || colors.blue;
};

export default function CompanyValues() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            Our Core Values
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Values That Drive Everything We Do
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our core values aren&apos;t just words on a wall—they&apos;re the principles that guide our decisions, 
            shape our culture, and define our commitment to customers, employees, and communities.
          </p>
        </div>

        {/* Core Values */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="grid lg:grid-cols-2 gap-8">
            {coreValues.map((value, index) => {
              const colorClasses = getColorClasses(value.color);
              return (
                <Card key={index} className={`hover:shadow-lg transition-smooth border-l-4 ${colorClasses.border}`}>
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className={`w-16 h-16 ${colorClasses.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <value.icon className={`w-8 h-8 ${colorClasses.text}`} />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-1">{value.title}</CardTitle>
                        <CardDescription className={`font-semibold ${colorClasses.text} mb-3`}>
                          {value.subtitle}
                        </CardDescription>
                        <p className="text-gray-700 leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Key Principles */}
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-3">Key Principles:</h5>
                        <ul className="space-y-2">
                          {value.principles.map((principle, principleIndex) => (
                            <li key={principleIndex} className="flex items-start gap-2 text-sm text-gray-700">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                              {principle}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Metrics */}
                      <div className={`${colorClasses.bg} rounded-lg p-4`}>
                        <div className="flex items-center gap-2 mb-2">
                          <Star className={`w-4 h-4 ${colorClasses.text}`} />
                          <span className="font-semibold text-gray-900">Impact Metric</span>
                        </div>
                        <p className={`text-sm ${colorClasses.text} font-medium`}>
                          {value.metrics}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Values in Action */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Values in Action
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our values create meaningful impact across every aspect of our business 
              and the communities we serve.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {valueImpact.map((impact, index) => (
              <Card key={index} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Target className="w-5 h-5 text-blue-600" />
                    </div>
                    {impact.title}
                  </CardTitle>
                  <CardDescription>
                    {impact.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {impact.examples.map((example, exampleIndex) => (
                      <li key={exampleIndex} className="flex items-center gap-2 text-sm text-gray-700">
                        <ArrowRight className="w-4 h-4 text-blue-500 flex-shrink-0" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Values Commitment */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white border-none">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">
                Living Our Values Every Day
              </h3>
              
              <p className="text-xl mb-8 opacity-90 leading-relaxed max-w-2xl mx-auto">
                Our values aren&apos;t just aspirational—they&apos;re actionable commitments that guide every 
                decision, drive every innovation, and inspire every team member to deliver excellence.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 focus-ring">
                  Join Our Team
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 focus-ring">
                  See Values in Action
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
