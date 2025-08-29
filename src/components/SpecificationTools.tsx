"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Download, 
  Copy,
  Search,
  CheckCircle,
  Settings,
  ArrowRight,
  Code,
  Award,
  Clock
} from 'lucide-react';

const specificationTemplates = [
  {
    id: "concrete-curing",
    title: "Concrete Curing Compounds",
    section: "03 39 00",
    description: "Standard specification for membrane-forming curing compounds",
    applications: ["Bridge Decks", "Parking Structures", "Industrial Floors"],
    lastUpdated: "2024-08-15",
    downloadCount: 1247,
    popular: true
  },
  {
    id: "concrete-sealers",
    title: "Concrete Protective Sealers",
    section: "03 39 23",
    description: "Penetrating and film-forming sealer specifications",
    applications: ["Parking Garages", "Marine Structures", "Highways"],
    lastUpdated: "2024-07-20",
    downloadCount: 892,
    popular: true
  },
  {
    id: "bridge-deck-treatment",
    title: "Bridge Deck Membrane Systems",
    section: "03 39 26",
    description: "DOT-approved waterproofing membrane specifications",
    applications: ["Bridge Decks", "Tunnel Structures"],
    lastUpdated: "2024-08-01",
    downloadCount: 634,
    popular: false
  },
  {
    id: "repair-materials",
    title: "Concrete Repair Materials",
    section: "03 01 30",
    description: "Structural and cosmetic concrete repair specifications",
    applications: ["Infrastructure Repair", "Building Restoration"],
    lastUpdated: "2024-06-10",
    downloadCount: 445,
    popular: false
  }
];

const customSpecBuilder = {
  projectTypes: ["Bridge", "Building", "Parking Structure", "Highway", "Industrial"],
  exposureConditions: ["Mild", "Moderate", "Severe", "Very Severe"],
  performanceRequirements: ["Standard", "High Performance", "DOT Approved", "LEED Compliant"],
  applicationMethods: ["Spray", "Roller", "Brush", "Immersion"]
};

export default function SpecificationTools() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState('all');

  const filteredSpecs = specificationTemplates.filter(spec => {
    const matchesSearch = spec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         spec.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSection = selectedSection === 'all' || spec.section.includes(selectedSection);
    return matchesSearch && matchesSection;
  });

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Specification Tools & Templates
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access professional-grade specification templates and tools designed to 
            streamline your specification writing process while ensuring compliance.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="templates" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="templates" className="flex items-center gap-2 focus-ring">
                <FileText className="w-4 h-4" />
                Templates
              </TabsTrigger>
              <TabsTrigger value="builder" className="flex items-center gap-2 focus-ring">
                <Settings className="w-4 h-4" />
                Custom Builder
              </TabsTrigger>
              <TabsTrigger value="library" className="flex items-center gap-2 focus-ring">
                <Code className="w-4 h-4" />
                Spec Library
              </TabsTrigger>
            </TabsList>

            {/* Templates Tab */}
            <TabsContent value="templates" className="space-y-6">
              {/* Search and Filter */}
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search specifications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 focus-ring"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={selectedSection === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedSection('all')}
                    className="focus-ring"
                  >
                    All Sections
                  </Button>
                  <Button
                    variant={selectedSection === '03 39' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedSection('03 39')}
                    className="focus-ring"
                  >
                    03 39 - Concrete Curing
                  </Button>
                  <Button
                    variant={selectedSection === '03 01' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedSection('03 01')}
                    className="focus-ring"
                  >
                    03 01 - Maintenance
                  </Button>
                </div>
              </div>

              {/* Templates Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {filteredSpecs.map((spec) => (
                  <Card key={spec.id} className="hover:shadow-lg transition-smooth">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="outline" className="text-xs">{spec.section}</Badge>
                          {spec.popular && (
                            <Badge className="bg-orange-100 text-orange-800 text-xs">Popular</Badge>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          {spec.downloadCount} downloads
                        </div>
                      </div>
                      <CardTitle className="text-lg">{spec.title}</CardTitle>
                      <CardDescription>{spec.description}</CardDescription>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      {/* Applications */}
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-2">Applications:</div>
                        <div className="flex flex-wrap gap-1">
                          {spec.applications.slice(0, 2).map((app, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {app}
                            </Badge>
                          ))}
                          {spec.applications.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{spec.applications.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Last Updated */}
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        Updated: {spec.lastUpdated}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1 focus-ring">
                          <Download className="w-3 h-3 mr-1" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm" className="focus-ring">
                          <Copy className="w-3 h-3" />
                        </Button>
                        <Button variant="outline" size="sm" className="focus-ring">
                          Preview
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* No Results */}
              {filteredSpecs.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No specifications found</h3>
                  <p className="text-gray-600 mb-4">Try adjusting your search terms or filters</p>
                  <Button 
                    variant="outline"
                    onClick={() => { setSearchTerm(''); setSelectedSection('all'); }}
                    className="focus-ring"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </TabsContent>

            {/* Custom Builder Tab */}
            <TabsContent value="builder" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5 text-blue-600" />
                    Custom Specification Builder
                  </CardTitle>
                  <CardDescription>
                    Create tailored specifications based on your project requirements
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Project Type */}
                    <div className="space-y-2">
                      <Label>Project Type</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {customSpecBuilder.projectTypes.map((type) => (
                          <Button
                            key={type}
                            variant="outline"
                            size="sm"
                            className="justify-start focus-ring"
                          >
                            {type}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Exposure Conditions */}
                    <div className="space-y-2">
                      <Label>Exposure Conditions</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {customSpecBuilder.exposureConditions.map((condition) => (
                          <Button
                            key={condition}
                            variant="outline"
                            size="sm"
                            className="justify-start focus-ring"
                          >
                            {condition}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Performance Requirements */}
                    <div className="space-y-2">
                      <Label>Performance Requirements</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {customSpecBuilder.performanceRequirements.map((req) => (
                          <Button
                            key={req}
                            variant="outline"
                            size="sm"
                            className="justify-start focus-ring"
                          >
                            {req}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Application Methods */}
                    <div className="space-y-2">
                      <Label>Application Method</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {customSpecBuilder.applicationMethods.map((method) => (
                          <Button
                            key={method}
                            variant="outline"
                            size="sm"
                            className="justify-start focus-ring"
                          >
                            {method}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <Button 
                      size="lg" 
                      className="w-full focus-ring"
                    >
                      Generate Custom Specification
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Spec Library Tab */}
            <TabsContent value="library" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Award className="w-5 h-5 text-green-600" />
                      DOT Approved Specs
                    </CardTitle>
                    <CardDescription>
                      State-approved specifications for infrastructure projects
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-sm text-gray-600">Coverage:</div>
                      <div className="text-2xl font-bold text-green-600">50 States</div>
                      <div className="text-sm text-gray-600">Latest updates from DOT agencies</div>
                      <Button variant="outline" className="w-full mt-4 focus-ring">
                        Browse DOT Specs
                        <ArrowRight className="ml-2 w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                      Standard Specifications
                    </CardTitle>
                    <CardDescription>
                      Industry-standard specifications for common applications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-sm text-gray-600">Available:</div>
                      <div className="text-2xl font-bold text-blue-600">150+ Specs</div>
                      <div className="text-sm text-gray-600">Regularly updated and verified</div>
                      <Button variant="outline" className="w-full mt-4 focus-ring">
                        Browse Standards
                        <ArrowRight className="ml-2 w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Settings className="w-5 h-5 text-purple-600" />
                      Custom Templates
                    </CardTitle>
                    <CardDescription>
                      Project-specific templates and specialized applications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-sm text-gray-600">Available:</div>
                      <div className="text-2xl font-bold text-purple-600">75+ Templates</div>
                      <div className="text-sm text-gray-600">Specialized and niche applications</div>
                      <Button variant="outline" className="w-full mt-4 focus-ring">
                        Browse Templates
                        <ArrowRight className="ml-2 w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
