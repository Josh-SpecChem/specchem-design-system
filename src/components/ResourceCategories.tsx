"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BookOpen,
  FileText,
  Video,
  Newspaper,
  Users,
  GraduationCap,
  Building,
  ArrowRight,
  Download,
  Star
} from 'lucide-react';

const resourceCategories = [
  {
    id: "technical-guides",
    title: "Technical Guides", 
    icon: BookOpen,
    description: "Comprehensive installation guides, best practices, and technical specifications for optimal product performance.",
    color: "blue",
    count: 125,
    popular: true,
    subcategories: ["Installation Guides", "Best Practices", "Troubleshooting", "Specifications"],
    recentItems: [
      { title: "Joint Sealing Installation Guide", downloads: "2.1k", type: "PDF" },
      { title: "Crack Repair Best Practices", downloads: "1.8k", type: "PDF" },
      { title: "Surface Preparation Manual", downloads: "1.5k", type: "PDF" }
    ]
  },
  {
    id: "whitepapers", 
    title: "Whitepapers & Research",
    icon: FileText,
    description: "In-depth research reports, industry analysis, and scientific studies from our material science experts.",
    color: "purple",
    count: 48,
    popular: true,
    subcategories: ["Industry Reports", "Research Studies", "Market Analysis", "Technical Papers"],
    recentItems: [
      { title: "2025 Infrastructure Trends", downloads: "3.2k", type: "PDF" },
      { title: "Polymer Science in Construction", downloads: "1.9k", type: "PDF" },
      { title: "Sustainability in Materials", downloads: "1.4k", type: "PDF" }
    ]
  },
  {
    id: "training-videos",
    title: "Training Videos",
    icon: Video,
    description: "Professional training content, product demonstrations, and expert-led educational sessions.",
    color: "green", 
    count: 89,
    popular: false,
    subcategories: ["Product Demos", "Installation Training", "Webinar Recordings", "Expert Interviews"],
    recentItems: [
      { title: "Crack Repair Masterclass", downloads: "950", type: "Video" },
      { title: "Joint Sealing Techniques", downloads: "850", type: "Video" },
      { title: "Quality Control Methods", downloads: "720", type: "Video" }
    ]
  },
  {
    id: "case-studies",
    title: "Case Studies",
    icon: Building,
    description: "Real-world project examples showcasing successful applications and measurable results.",
    color: "orange",
    count: 156,
    popular: true,
    subcategories: ["Highway Projects", "Bridge Repairs", "Airport Applications", "Municipal Works"],
    recentItems: [
      { title: "I-75 Bridge Rehabilitation", downloads: "1.6k", type: "PDF" },
      { title: "Denver Airport Runway Repair", downloads: "1.3k", type: "PDF" },
      { title: "City Infrastructure Upgrade", downloads: "1.1k", type: "PDF" }
    ]
  },
  {
    id: "industry-news",
    title: "Industry News & Insights",
    icon: Newspaper,
    description: "Latest industry news, regulatory updates, and market insights to keep you informed.",
    color: "red",
    count: 224,
    popular: false,
    subcategories: ["Market Updates", "Regulatory Changes", "Technology News", "Industry Events"],
    recentItems: [
      { title: "New DOT Regulations 2025", downloads: "2.8k", type: "Article" },
      { title: "Infrastructure Bill Impact", downloads: "2.1k", type: "Article" },
      { title: "Material Innovation Trends", downloads: "1.7k", type: "Article" }
    ]
  },
  {
    id: "webinars",
    title: "Webinars & Events",
    icon: GraduationCap,
    description: "Live and recorded educational events, expert panels, and continuing education opportunities.",
    color: "indigo",
    count: 67,
    popular: false,
    subcategories: ["Live Webinars", "Recorded Sessions", "Expert Panels", "CEU Courses"],
    recentItems: [
      { title: "Advanced Repair Techniques", downloads: "1.2k", type: "Recording" },
      { title: "Sustainability in Construction", downloads: "980", type: "Recording" },
      { title: "Future of Infrastructure", downloads: "850", type: "Recording" }
    ]
  }
];

const getColorClasses = (color: string) => {
  const colorMap: Record<string, string> = {
    blue: "border-blue-200 bg-blue-50 hover:bg-blue-100",
    purple: "border-purple-200 bg-purple-50 hover:bg-purple-100", 
    green: "border-green-200 bg-green-50 hover:bg-green-100",
    orange: "border-orange-200 bg-orange-50 hover:bg-orange-100",
    red: "border-red-200 bg-red-50 hover:bg-red-100",
    indigo: "border-indigo-200 bg-indigo-50 hover:bg-indigo-100"
  };
  return colorMap[color] || colorMap.blue;
};

const getIconColorClasses = (color: string) => {
  const colorMap: Record<string, string> = {
    blue: "text-blue-600",
    purple: "text-purple-600",
    green: "text-green-600", 
    orange: "text-orange-600",
    red: "text-red-600",
    indigo: "text-indigo-600"
  };
  return colorMap[color] || colorMap.blue;
};

export default function ResourceCategories() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Explore Resource Categories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Organized collections of expert knowledge spanning technical guides, research, 
            training materials, and industry insights to support your projects.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {resourceCategories.map((category) => (
              <Card 
                key={category.id} 
                className={`cursor-pointer transition-smooth ${getColorClasses(category.color)} ${
                  selectedCategory === category.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-3 rounded-lg bg-white shadow-sm`}>
                      <category.icon className={`w-6 h-6 ${getIconColorClasses(category.color)}`} />
                    </div>
                    <div className="flex items-center gap-2">
                      {category.popular && (
                        <Badge className="bg-orange-100 text-orange-800 text-xs">
                          <Star className="w-3 h-3 mr-1" />
                          Popular
                        </Badge>
                      )}
                      <Badge variant="outline" className="text-xs">
                        {category.count} items
                      </Badge>
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl mb-2">{category.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {category.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  {/* Subcategories */}
                  <div className="mb-4">
                    <div className="text-xs font-medium text-gray-700 mb-2">Subcategories:</div>
                    <div className="flex flex-wrap gap-1">
                      {category.subcategories.slice(0, 3).map((sub, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {sub}
                        </Badge>
                      ))}
                      {category.subcategories.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{category.subcategories.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Recent Items Preview */}
                  {selectedCategory === category.id && (
                    <div className="space-y-3 mb-4 animate-in slide-in-from-top-1 duration-200">
                      <div className="text-xs font-medium text-gray-700">Recent Items:</div>
                      {category.recentItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between bg-white rounded p-2 text-xs">
                          <div className="flex-1 truncate">
                            <div className="font-medium text-gray-900">{item.title}</div>
                            <div className="text-gray-500">{item.type}</div>
                          </div>
                          <div className="flex items-center gap-1 text-gray-500 ml-2">
                            <Download className="w-3 h-3" />
                            <span>{item.downloads}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Action Button */}
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full focus-ring"
                  >
                    Browse {category.title}
                    <ArrowRight className="ml-2 w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Access Bar */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="text-center lg:text-left">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Can&apos;t find what you&apos;re looking for?
                </h3>
                <p className="text-gray-600">
                  Our experts can help you find the right resources or create custom content for your specific needs.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="focus-ring">
                  <Users className="w-4 h-4 mr-2" />
                  Contact Expert
                </Button>
                <Button variant="outline" className="focus-ring">
                  <FileText className="w-4 h-4 mr-2" />
                  Request Custom Content
                </Button>
              </div>
            </div>
          </div>

          {/* Category Statistics */}
          <div className="grid md:grid-cols-4 gap-6 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {resourceCategories.reduce((acc, cat) => acc + cat.count, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Resources</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {resourceCategories.filter(cat => cat.popular).length}
              </div>
              <div className="text-sm text-gray-600">Popular Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-1">15k+</div>
              <div className="text-sm text-gray-600">Monthly Downloads</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">45</div>
              <div className="text-sm text-gray-600">Expert Contributors</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
