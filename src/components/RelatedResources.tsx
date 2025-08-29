"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Download, 
  Video, 
  BookOpen, 
  Calculator,
  Users,
  Award,
  ExternalLink,
  ArrowRight,
  Clock,
  Tag
} from 'lucide-react';

interface ResourceItem {
  title: string;
  description: string;
  type: string;
  featured: boolean;
  size?: string;
  duration?: string;
  downloadUrl?: string;
  viewUrl?: string;
  launchUrl?: string;
  interactive?: boolean;
  certified?: boolean;
}

interface ResourceCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  items: ResourceItem[];
}

const resourceCategories: ResourceCategory[] = [
  {
    id: "technical-docs",
    title: "Technical Documentation",
    icon: <FileText className="w-6 h-6" />,
    description: "Comprehensive technical resources and specifications",
    items: [
      {
        title: "Product Data Sheet",
        description: "Complete technical specifications and performance data",
        type: "PDF",
        size: "2.3 MB",
        downloadUrl: "#",
        featured: true
      },
      {
        title: "Safety Data Sheet",
        description: "Safety information and handling procedures",
        type: "PDF", 
        size: "1.8 MB",
        downloadUrl: "#",
        featured: true
      },
      {
        title: "Installation Guide",
        description: "Step-by-step application instructions",
        type: "PDF",
        size: "4.1 MB",
        downloadUrl: "#",
        featured: false
      },
      {
        title: "Troubleshooting Guide",
        description: "Common issues and solutions",
        type: "PDF",
        size: "1.2 MB",
        downloadUrl: "#",
        featured: false
      }
    ]
  },
  {
    id: "training-resources",
    title: "Training & Education",
    icon: <BookOpen className="w-6 h-6" />,
    description: "Educational materials and training resources",
    items: [
      {
        title: "Application Training Video",
        description: "Professional application techniques demonstration",
        type: "Video",
        duration: "12 min",
        viewUrl: "#",
        featured: true
      },
      {
        title: "Product Overview Webinar",
        description: "Features, benefits, and best practices",
        type: "Video", 
        duration: "45 min",
        viewUrl: "#",
        featured: false
      },
      {
        title: "Certification Course",
        description: "Complete training with certification",
        type: "Course",
        duration: "2 hours",
        viewUrl: "#",
        featured: false
      }
    ]
  },
  {
    id: "tools-calculators",
    title: "Tools & Calculators",
    icon: <Calculator className="w-6 h-6" />,
    description: "Interactive tools to assist with planning and application",
    items: [
      {
        title: "Coverage Calculator",
        description: "Calculate product quantity needed for your project",
        type: "Tool",
        interactive: true,
        launchUrl: "#",
        featured: true
      },
      {
        title: "Cost Estimator",
        description: "Estimate project costs including labor and materials",
        type: "Tool",
        interactive: true,
        launchUrl: "#",
        featured: false
      },
      {
        title: "Environmental Conditions Checker",
        description: "Verify application conditions are optimal",
        type: "Tool",
        interactive: true,
        launchUrl: "#",
        featured: false
      }
    ]
  },
  {
    id: "certifications",
    title: "Certifications & Approvals",
    icon: <Award className="w-6 h-6" />,
    description: "Industry certifications and regulatory approvals",
    items: [
      {
        title: "DOT Approval Letter",
        description: "Department of Transportation approval documentation",
        type: "PDF",
        certified: true,
        downloadUrl: "#",
        featured: true
      },
      {
        title: "LEED Contribution Statement",
        description: "Environmental impact and LEED credit information",
        type: "PDF",
        certified: true,
        downloadUrl: "#",
        featured: false
      },
      {
        title: "Third-Party Test Results",
        description: "Independent laboratory test reports",
        type: "PDF",
        certified: true,
        downloadUrl: "#",
        featured: false
      }
    ]
  }
];

const relatedProducts = [
  {
    name: "Concrete Cleaner & Degreaser",
    category: "Surface Preparation",
    description: "Industrial-strength cleaner for optimal surface prep"
  },
  {
    name: "Crack Repair Compound",
    category: "Repair Materials", 
    description: "High-strength repair for cracks and surface defects"
  },
  {
    name: "Primer/Sealer",
    category: "Surface Treatment",
    description: "Enhanced adhesion for difficult substrates"
  }
];

export default function RelatedResources() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Related Resources
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need for successful project completion. Download technical documents, 
            access training materials, and explore complementary products.
          </p>
        </div>

        {/* Resource Categories */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="grid lg:grid-cols-2 gap-8">
            {resourceCategories.map((category) => (
              <Card key={category.id} className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="text-primary">{category.icon}</div>
                    {category.title}
                  </CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {category.items.map((item, index) => (
                    <div 
                      key={index}
                      className={`p-4 border rounded-lg hover:bg-gray-50 transition-smooth ${item.featured ? 'border-primary bg-primary/5' : 'border-gray-200'}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-gray-900">{item.title}</h4>
                            {item.featured && (
                              <Badge className="bg-primary text-white text-xs">Featured</Badge>
                            )}
                            {item.certified && (
                              <Badge className="bg-green-100 text-green-800 text-xs">
                                <Award className="w-3 h-3 mr-1" />
                                Certified
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                          
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <Tag className="w-3 h-3" />
                              {item.type}
                            </div>
                            {item.size && (
                              <div className="flex items-center gap-1">
                                <Download className="w-3 h-3" />
                                {item.size}
                              </div>
                            )}
                            {item.duration && (
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {item.duration}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex gap-2 ml-4">
                          {item.downloadUrl && (
                            <Button size="sm" variant="outline" className="focus-ring">
                              <Download className="w-3 h-3" />
                            </Button>
                          )}
                          {item.viewUrl && (
                            <Button size="sm" variant="outline" className="focus-ring">
                              <Video className="w-3 h-3" />
                            </Button>
                          )}
                          {item.launchUrl && (
                            <Button size="sm" className="focus-ring">
                              <ExternalLink className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <div className="max-w-6xl mx-auto mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Complementary Products
              </CardTitle>
              <CardDescription>
                Products that work well together for complete system solutions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedProducts.map((product, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-primary transition-smooth">
                    <div className="mb-2">
                      <Badge variant="outline" className="text-xs mb-2">{product.category}</Badge>
                      <h4 className="font-medium text-gray-900">{product.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                    <Button size="sm" variant="outline" className="w-full focus-ring">
                      View Product
                      <ArrowRight className="ml-1 w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Support CTA */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-primary to-primary/80 text-white">
            <CardContent className="text-center py-12">
              <h3 className="text-2xl font-bold mb-4">Need Additional Support?</h3>
              <p className="text-primary-foreground/90 mb-6 text-lg">
                Our technical team is available to help with product selection, 
                application guidance, and troubleshooting.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="bg-white text-primary hover:bg-gray-100 focus-ring"
                >
                  Contact Technical Support
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-primary focus-ring"
                >
                  Schedule Training
                  <Users className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
