"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Shield,
  Clock,
  CheckCircle,
  AlertTriangle,
  FileText,
  Calendar,
  Mail,
  Phone,
  Search,
  Package,
  Truck,
  Settings,
  Award,
  Globe,
  Users,
  ArrowRight,
  Download,
  ExternalLink,
  Info
} from 'lucide-react';

export default function WarrantyPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const warrantyTypes = [
    {
      id: 'standard',
      title: "Standard Product Warranty",
      duration: "1-2 Years",
      icon: Shield,
      color: "blue",
      coverage: "Manufacturing defects, material quality, performance specifications",
      description: "Comprehensive warranty covering all standard SpecChem products when used according to instructions.",
      keyPoints: [
        "Covers manufacturing defects and material quality issues",
        "Performance guarantee when used per specifications",
        "Free replacement or refund for qualifying claims",
        "Technical support included throughout warranty period"
      ],
      exclusions: [
        "Damage from misuse or improper application",
        "Environmental damage beyond product specifications",
        "Normal wear and aging",
        "Modifications to original product formulation"
      ]
    },
    {
      id: 'extended',
      title: "Extended Performance Warranty",
      duration: "3-5 Years",
      icon: Award,
      color: "green",
      coverage: "Enhanced performance guarantee, extended technical support, priority service",
      description: "Premium warranty option providing extended coverage and enhanced support services.",
      keyPoints: [
        "Extended performance guarantee up to 5 years",
        "Priority technical support and service",
        "On-site inspection and consultation services",
        "Expedited claim processing and resolution"
      ],
      exclusions: [
        "Extreme environmental conditions beyond specifications",
        "Structural failures not related to product performance",
        "Third-party modifications or additions",
        "Force majeure events and natural disasters"
      ]
    },
    {
      id: 'specialty',
      title: "Specialty Systems Warranty",
      duration: "Varies",
      icon: Settings,
      color: "purple",
      coverage: "Engineered systems, custom formulations, specialized applications",
      description: "Tailored warranty coverage for engineered systems and custom product solutions.",
      keyPoints: [
        "Custom warranty terms based on application",
        "Comprehensive system performance guarantee",
        "Dedicated technical support team",
        "Regular performance monitoring and maintenance"
      ],
      exclusions: [
        "Changes to original system design",
        "Use outside specified parameters",
        "Interference from incompatible materials",
        "Inadequate substrate preparation"
      ]
    },
    {
      id: 'international',
      title: "International Warranty",
      duration: "Region Specific",
      icon: Globe,
      color: "orange",
      coverage: "Global coverage with local support, regional compliance standards",
      description: "Warranty coverage adapted to local regulations and standards for international projects.",
      keyPoints: [
        "Local warranty terms per regional regulations",
        "Regional technical support networks",
        "Compliance with local building codes",
        "Multi-language documentation and support"
      ],
      exclusions: [
        "Import/export restrictions and delays",
        "Local regulatory changes affecting coverage",
        "Currency fluctuation impacts",
        "Regional availability limitations"
      ]
    }
  ];

  const warrantyProcess = [
    {
      step: 1,
      title: "Documentation Review",
      description: "Gather purchase documentation, product information, and application details",
      icon: FileText,
      timeframe: "1-2 Business Days"
    },
    {
      step: 2,
      title: "Initial Assessment",
      description: "Technical team reviews claim and conducts preliminary evaluation",
      icon: Search,
      timeframe: "3-5 Business Days"
    },
    {
      step: 3,
      title: "Field Inspection",
      description: "On-site inspection by certified technician (if required)",
      icon: Users,
      timeframe: "5-10 Business Days"
    },
    {
      step: 4,
      title: "Resolution Decision",
      description: "Warranty determination and resolution recommendation",
      icon: CheckCircle,
      timeframe: "2-3 Business Days"
    },
    {
      step: 5,
      title: "Implementation",
      description: "Execute approved resolution (replacement, repair, or refund)",
      icon: Package,
      timeframe: "5-15 Business Days"
    }
  ];

  const claimRequirements = [
    {
      category: "Documentation",
      icon: FileText,
      items: [
        "Original purchase receipt or invoice",
        "Product batch/lot numbers",
        "Installation date and contractor information",
        "Photographic evidence of issue"
      ]
    },
    {
      category: "Technical Information",
      icon: Settings,
      items: [
        "Product application method and conditions",
        "Substrate preparation details",
        "Environmental conditions during application",
        "Any modifications or additions made"
      ]
    },
    {
      category: "Timeline",
      icon: Clock,
      items: [
        "Claims must be filed within warranty period",
        "Written notice required within 30 days of discovery",
        "Prompt access for inspection when requested",
        "Timely response to information requests"
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-800", badge: "bg-blue-100" },
      green: { bg: "bg-green-50", border: "border-green-200", text: "text-green-800", badge: "bg-green-100" },
      purple: { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-800", badge: "bg-purple-100" },
      orange: { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-800", badge: "bg-orange-100" }
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Product Warranties & Protection
            </h1>
            <p className="text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto">
              Comprehensive warranty coverage and protection for all SpecChem products. 
              Your investment is protected with industry-leading warranty terms.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-700">
                File a Warranty Claim
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-700">
                Download Warranty Guide
                <Download className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Warranty Coverage Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Warranty Coverage Types
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose from multiple warranty options designed to protect your investment 
                and ensure long-term performance of SpecChem products.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {warrantyTypes.map((warranty, index) => {
                const colors = getColorClasses(warranty.color);
                return (
                  <Card key={index} className={`hover:shadow-xl transition-all duration-300 ${colors.bg} ${colors.border} border`}>
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 ${colors.badge} rounded-lg flex items-center justify-center`}>
                            <warranty.icon className={`w-6 h-6 ${colors.text}`} />
                          </div>
                          <div>
                            <CardTitle className="text-xl text-gray-900">{warranty.title}</CardTitle>
                            <Badge className={`${colors.badge} ${colors.text} mt-1`}>
                              <Clock className="w-3 h-3 mr-1" />
                              {warranty.duration}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <CardDescription className="text-gray-700">
                        {warranty.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          Coverage Includes:
                        </h4>
                        <ul className="space-y-2">
                          {warranty.keyPoints.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                              <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-orange-600" />
                          Exclusions:
                        </h4>
                        <ul className="space-y-2">
                          {warranty.exclusions.map((exclusion, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                              <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 flex-shrink-0" />
                              {exclusion}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button className="w-full" variant="outline">
                        Learn More About {warranty.title}
                        <ExternalLink className="ml-2 w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Warranty Claim Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Warranty Claim Process
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our streamlined warranty claim process ensures quick resolution and minimal disruption to your projects.
              </p>
            </div>

            <div className="space-y-8">
              {warrantyProcess.map((step, index) => (
                <div key={index} className="relative">
                  <Card className="hover:shadow-lg transition-smooth">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-6">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                            {step.step}
                          </div>
                        </div>
                        
                        <div className="flex-grow">
                          <div className="flex items-center gap-4 mb-3">
                            <step.icon className="w-6 h-6 text-blue-600" />
                            <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                            <Badge variant="outline" className="text-sm">
                              {step.timeframe}
                            </Badge>
                          </div>
                          <p className="text-gray-700">{step.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {index < warrantyProcess.length - 1 && (
                    <div className="flex justify-center my-4">
                      <div className="w-0.5 h-8 bg-gray-300" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Claim Requirements */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Warranty Claim Requirements
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                To ensure efficient processing of your warranty claim, please prepare the following information and documentation.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {claimRequirements.map((requirement, index) => (
                <Card key={index} className="hover:shadow-lg transition-smooth">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <requirement.icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{requirement.category}</CardTitle>
                  </CardHeader>
                  
                  <CardContent>
                    <ul className="space-y-3">
                      {requirement.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Warranty Support Center */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Warranty Support Center
              </h2>
              <p className="text-xl text-gray-600">
                Get expert assistance with warranty questions, claims, and technical support.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="hover:shadow-lg transition-smooth">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardTitle>24/7 Warranty Hotline</CardTitle>
                  <CardDescription>Immediate assistance for urgent warranty claims</CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="text-2xl font-bold text-blue-600">
                    +1 (216) 555-0199
                  </div>
                  <p className="text-sm text-gray-600">
                    Available 24/7 for emergency warranty claims and urgent technical support
                  </p>
                  <Button className="w-full">
                    Call Warranty Support
                    <Phone className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-smooth">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-green-600" />
                  </div>
                  <CardTitle>Online Warranty Center</CardTitle>
                  <CardDescription>Submit claims and track status online</CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="text-lg font-semibold text-gray-900">
                    warranty@specchemllc.com
                  </div>
                  <p className="text-sm text-gray-600">
                    Upload documentation, submit claims, and receive status updates via our online portal
                  </p>
                  <Button className="w-full" variant="outline">
                    Access Online Portal
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="mt-12">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="flex items-center justify-center gap-2">
                    <Settings className="w-6 h-6 text-blue-600" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
                      <FileText className="w-6 h-6 text-blue-600" />
                      <span className="text-sm">File New Claim</span>
                    </Button>
                    <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
                      <Search className="w-6 h-6 text-green-600" />
                      <span className="text-sm">Check Claim Status</span>
                    </Button>
                    <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
                      <Download className="w-6 h-6 text-purple-600" />
                      <span className="text-sm">Download Forms</span>
                    </Button>
                    <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
                      <Users className="w-6 h-6 text-orange-600" />
                      <span className="text-sm">Contact Expert</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Warranty FAQ
              </h2>
              <p className="text-xl text-gray-600">
                Common questions about SpecChem warranties and coverage.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  question: "What is covered under the standard product warranty?",
                  answer: "The standard warranty covers manufacturing defects, material quality issues, and performance failures when products are used according to specifications and application instructions."
                },
                {
                  question: "How long do I have to file a warranty claim?",
                  answer: "Warranty claims must be filed within the warranty period for your specific product. You must provide written notice within 30 days of discovering any issue."
                },
                {
                  question: "Does the warranty cover labor costs for repairs?",
                  answer: "Product warranties typically cover material replacement or refund. Labor costs may be covered under extended warranty programs or specific project agreements."
                },
                {
                  question: "Are there different warranty terms for international projects?",
                  answer: "Yes, international warranties are adapted to local regulations and standards. Coverage terms may vary by region to comply with local requirements."
                },
                {
                  question: "Can I extend my warranty coverage?",
                  answer: "Extended warranty options are available for most products. Contact our warranty team to discuss extended coverage options for your specific application."
                }
              ].map((faq, index) => (
                <Card key={index} className="hover:shadow-lg transition-smooth">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-lg">
                      <Info className="w-5 h-5 text-blue-600" />
                      {faq.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
