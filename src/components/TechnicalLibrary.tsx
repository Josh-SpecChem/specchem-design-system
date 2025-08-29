"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  FileText, 
  Download, 
  Search,
  Filter,
  Calendar,
  Eye,
  Star,
  ArrowRight,
  BookOpen,
  Award,
  Beaker,
  Shield
} from 'lucide-react';

const documentCategories = [
  {
    id: "data-sheets",
    title: "Product Data Sheets",
    icon: <FileText className="w-5 h-5" />,
    count: 200,
    description: "Technical specifications and performance data"
  },
  {
    id: "safety-sheets",
    title: "Safety Data Sheets", 
    icon: <Shield className="w-5 h-5" />,
    count: 185,
    description: "Safety information and handling procedures"
  },
  {
    id: "test-reports",
    title: "Test Reports",
    icon: <Beaker className="w-5 h-5" />,
    count: 95,
    description: "Independent laboratory test results"
  },
  {
    id: "certifications",
    title: "Certifications",
    icon: <Award className="w-5 h-5" />,
    count: 150,
    description: "Industry certifications and approvals"
  },
  {
    id: "application-guides",
    title: "Application Guides",
    icon: <BookOpen className="w-5 h-5" />,
    count: 75,
    description: "Detailed installation procedures"
  }
];

const technicalDocuments = [
  {
    id: "pds-cure-seal-25",
    title: "Cure & Seal 25% - Product Data Sheet",
    category: "Product Data Sheets",
    fileSize: "2.3 MB",
    lastUpdated: "2024-08-20",
    downloads: 1456,
    rating: 4.9,
    featured: true,
    tags: ["DOT Approved", "VOC Compliant", "Bridge Decks"],
    description: "Complete technical specifications for membrane-forming curing compound"
  },
  {
    id: "sds-cure-seal-25",
    title: "Cure & Seal 25% - Safety Data Sheet",
    category: "Safety Data Sheets", 
    fileSize: "1.8 MB",
    lastUpdated: "2024-08-15",
    downloads: 892,
    rating: 4.8,
    featured: true,
    tags: ["Safety", "Handling", "OSHA Compliant"],
    description: "Safety information and proper handling procedures"
  },
  {
    id: "test-chloride-resistance",
    title: "Chloride Ion Penetration Test Results",
    category: "Test Reports",
    fileSize: "4.1 MB", 
    lastUpdated: "2024-07-30",
    downloads: 634,
    rating: 4.7,
    featured: false,
    tags: ["ASTM C1202", "Chloride Resistance", "Performance"],
    description: "Third-party test results for chloride ion penetration resistance"
  },
  {
    id: "dot-approval-letter",
    title: "DOT Approval Letter - Multiple States",
    category: "Certifications",
    fileSize: "1.2 MB",
    lastUpdated: "2024-08-10", 
    downloads: 1123,
    rating: 5.0,
    featured: true,
    tags: ["DOT", "Approval", "Infrastructure"],
    description: "Official approval letters from state departments of transportation"
  },
  {
    id: "application-bridge-decks",
    title: "Bridge Deck Application Guide",
    category: "Application Guides",
    fileSize: "3.7 MB",
    lastUpdated: "2024-07-25",
    downloads: 789,
    rating: 4.9,
    featured: false,
    tags: ["Bridge Decks", "Application", "Best Practices"],
    description: "Step-by-step guide for bridge deck surface treatment applications"
  },
  {
    id: "leed-contribution",
    title: "LEED v4.1 Contribution Statement",
    category: "Certifications",
    fileSize: "0.8 MB",
    lastUpdated: "2024-06-15",
    downloads: 445,
    rating: 4.6,
    featured: false,
    tags: ["LEED", "Green Building", "Sustainability"],
    description: "Environmental impact data for LEED credit calculations"
  }
];

export default function TechnicalLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFeatured, setShowFeatured] = useState(false);

  const filteredDocs = technicalDocuments.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesFeatured = !showFeatured || doc.featured;
    return matchesSearch && matchesCategory && matchesFeatured;
  });

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Technical Document Library
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access comprehensive technical documentation including data sheets, test reports, 
            certifications, and application guides. All documents are regularly updated and verified.
          </p>
        </div>

        {/* Document Categories */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {documentCategories.map((category) => (
              <Card 
                key={category.id} 
                className={`cursor-pointer transition-smooth ${
                  selectedCategory === category.title ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'
                }`}
                onClick={() => setSelectedCategory(selectedCategory === category.title ? 'all' : category.title)}
              >
                <CardContent className="p-4 text-center">
                  <div className={`mb-2 flex justify-center ${
                    selectedCategory === category.title ? 'text-blue-600' : 'text-gray-600'
                  }`}>
                    {category.icon}
                  </div>
                  <h3 className="font-medium text-sm mb-1">{category.title}</h3>
                  <p className="text-xs text-gray-500 mb-2">{category.description}</p>
                  <Badge variant="outline" className="text-xs">
                    {category.count} docs
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search technical documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 focus-ring"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-2">
              <Button
                variant={showFeatured ? "default" : "outline"}
                size="sm"
                onClick={() => setShowFeatured(!showFeatured)}
                className="focus-ring"
              >
                <Star className="w-3 h-3 mr-1" />
                Featured Only
              </Button>
              <Button variant="outline" size="sm" className="focus-ring">
                <Filter className="w-3 h-3 mr-1" />
                More Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Documents Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map((doc) => (
              <Card key={doc.id} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="outline" className="text-xs">{doc.category}</Badge>
                      {doc.featured && (
                        <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      {doc.rating}
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">{doc.title}</CardTitle>
                  <CardDescription>{doc.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {doc.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {doc.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{doc.tags.length - 3}
                      </Badge>
                    )}
                  </div>

                  {/* Document Info */}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-3">
                      <span>{doc.fileSize}</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {doc.lastUpdated}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      {doc.downloads}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 focus-ring">
                      <Download className="w-3 h-3 mr-1" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm" className="focus-ring">
                      <Eye className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {filteredDocs.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No documents found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search terms or filters</p>
              <Button 
                variant="outline"
                onClick={() => { 
                  setSearchTerm(''); 
                  setSelectedCategory('all'); 
                  setShowFeatured(false); 
                }}
                className="focus-ring"
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>

        {/* Document Request CTA */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card className="bg-gradient-to-r from-blue-50 to-gray-50 border-2">
            <CardContent className="text-center py-12">
              <BookOpen className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Need Additional Documentation?
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Can&apos;t find the document you need? Our technical team can provide 
                custom documentation, additional test data, or project-specific materials.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="focus-ring">
                  Request Custom Documentation
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="focus-ring">
                  Contact Technical Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
