"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Download,
  ExternalLink,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  BookOpen,
  Scale,
  Shield,
  Truck,
  Building,
  Globe
} from 'lucide-react';

interface Specification {
  id: string;
  title: string;
  code: string;
  category: string;
  version: string;
  effectiveDate: string;
  lastUpdated: string;
  status: 'current' | 'draft' | 'superseded';
  description: string;
  applicableProducts: string[];
  testMethods: string[];
  requirements: {
    property: string;
    requirement: string;
    testMethod: string;
  }[];
  documents: {
    name: string;
    type: 'specification' | 'test-method' | 'amendment' | 'guidance';
    url: string;
    size: string;
  }[];
}

const specifications: Specification[] = [
  {
    id: "1",
    title: "Joint Sealers for Concrete Pavements",
    code: "TX-DOT-3074",
    category: "Joint Sealers",
    version: "2024.1",
    effectiveDate: "2024-01-01",
    lastUpdated: "2024-07-15",
    status: "current",
    description: "This specification covers requirements for hot-applied joint sealers used in concrete pavement joints for highway construction.",
    applicableProducts: ["SpecWrap 1500", "SpecSeal Ultra", "FlexiJoint 2000"],
    testMethods: ["ASTM D6690", "AASHTO M324", "ASTM D5893"],
    requirements: [
      {
        property: "Penetration at 25°C",
        requirement: "70-130 dmm",
        testMethod: "ASTM D5"
      },
      {
        property: "Softening Point",
        requirement: "≥ 88°C",
        testMethod: "ASTM D36"
      },
      {
        property: "Flow at 60°C",
        requirement: "≤ 5 mm",
        testMethod: "ASTM D6"
      },
      {
        property: "Bond Strength",
        requirement: "≥ 0.2 MPa",
        testMethod: "ASTM D6690"
      }
    ],
    documents: [
      {
        name: "TX-DOT-3074 Full Specification",
        type: "specification",
        url: "/docs/tx-dot-3074-specification.pdf",
        size: "2.4 MB"
      },
      {
        name: "Test Method Procedures",
        type: "test-method", 
        url: "/docs/tx-dot-3074-test-methods.pdf",
        size: "1.8 MB"
      },
      {
        name: "2024 Amendment",
        type: "amendment",
        url: "/docs/tx-dot-3074-amendment-2024.pdf",
        size: "0.5 MB"
      }
    ]
  },
  {
    id: "2",
    title: "Crack Fillers for Asphalt Pavements",
    code: "TX-DOT-2550",
    category: "Crack Fillers",
    version: "2023.2", 
    effectiveDate: "2023-06-01",
    lastUpdated: "2024-03-20",
    status: "current",
    description: "Specification for hot-applied crack fillers used in preventive maintenance of asphalt pavements on state highways.",
    applicableProducts: ["CrackBond Pro", "CrackStop Elite"],
    testMethods: ["ASTM D6690", "ASTM D5893", "AASHTO T301"],
    requirements: [
      {
        property: "Penetration at 25°C",
        requirement: "50-90 dmm",
        testMethod: "ASTM D5"
      },
      {
        property: "Softening Point",
        requirement: "≥ 93°C",
        testMethod: "ASTM D36"
      },
      {
        property: "Flexibility at -18°C",
        requirement: "Pass",
        testMethod: "ASTM D5893"
      },
      {
        property: "Adhesion",
        requirement: "≥ 0.3 MPa",
        testMethod: "AASHTO T301"
      }
    ],
    documents: [
      {
        name: "TX-DOT-2550 Full Specification",
        type: "specification",
        url: "/docs/tx-dot-2550-specification.pdf",
        size: "1.9 MB"
      },
      {
        name: "Quality Control Guidelines",
        type: "guidance",
        url: "/docs/tx-dot-2550-qc-guidelines.pdf",
        size: "1.2 MB"
      }
    ]
  },
  {
    id: "3",
    title: "Structural Adhesives for Concrete Repair",
    code: "TX-DOT-4201",
    category: "Adhesives",
    version: "2024.1",
    effectiveDate: "2024-03-01", 
    lastUpdated: "2024-08-10",
    status: "current",
    description: "Requirements for epoxy adhesives used in structural concrete repair and rehabilitation projects.",
    applicableProducts: ["SpecBond Highway"],
    testMethods: ["ASTM C881", "AASHTO M235", "ASTM C882"],
    requirements: [
      {
        property: "Compressive Strength",
        requirement: "≥ 75 MPa",
        testMethod: "ASTM C579"
      },
      {
        property: "Tensile Strength", 
        requirement: "≥ 20 MPa",
        testMethod: "ASTM D638"
      },
      {
        property: "Bond Strength to Concrete",
        requirement: "≥ 2.1 MPa",
        testMethod: "ASTM C882"
      },
      {
        property: "Working Time at 23°C",
        requirement: "≥ 30 minutes",
        testMethod: "ASTM C881"
      }
    ],
    documents: [
      {
        name: "TX-DOT-4201 Full Specification",
        type: "specification",
        url: "/docs/tx-dot-4201-specification.pdf", 
        size: "2.1 MB"
      },
      {
        name: "Application Guidelines",
        type: "guidance",
        url: "/docs/tx-dot-4201-application.pdf",
        size: "1.5 MB"
      },
      {
        name: "Test Procedures Manual",
        type: "test-method",
        url: "/docs/tx-dot-4201-test-procedures.pdf",
        size: "2.8 MB"
      }
    ]
  }
];

const categories = ["All Categories", "Joint Sealers", "Crack Fillers", "Adhesives"];
const statusOptions = ["All Status", "Current", "Draft", "Superseded"];

export default function DOTSpecifications() {
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  const filteredSpecs = specifications.filter(spec => {
    const matchesCategory = selectedCategory === 'All Categories' || spec.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All Status' || spec.status === selectedStatus.toLowerCase();
    return matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'current': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'superseded': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'current': return <CheckCircle className="w-3 h-3" />;
      case 'draft': return <Clock className="w-3 h-3" />;
      case 'superseded': return <AlertTriangle className="w-3 h-3" />;
      default: return <FileText className="w-3 h-3" />;
    }
  };

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'specification': return <BookOpen className="w-4 h-4" />;
      case 'test-method': return <Scale className="w-4 h-4" />;
      case 'amendment': return <FileText className="w-4 h-4" />;
      case 'guidance': return <Shield className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            DOT Specifications & Standards
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete technical specifications, test methods, and requirements for all 
            DOT-approved SpecChem products with downloadable documentation.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
            {/* Category Filter */}
            <div className="flex gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="focus-ring"
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Status Filter */}
            <div className="flex gap-2">
              {statusOptions.map((status) => (
                <Button
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(status)}
                  className="focus-ring"
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Specifications List */}
        <div className="max-w-6xl mx-auto">
          <div className="space-y-6">
            {filteredSpecs.map((spec) => (
              <Card key={spec.id} className="hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1">{spec.title}</CardTitle>
                      <CardDescription className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          <FileText className="w-4 h-4" />
                          {spec.code} v{spec.version}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Effective: {spec.effectiveDate}
                        </span>
                      </CardDescription>
                    </div>
                    <Badge className={`${getStatusColor(spec.status)}`}>
                      {getStatusIcon(spec.status)}
                      <span className="ml-1 capitalize">{spec.status}</span>
                    </Badge>
                  </div>
                  
                  <p className="text-gray-600">{spec.description}</p>
                </CardHeader>

                <CardContent>
                  <Tabs defaultValue="requirements" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="requirements">Requirements</TabsTrigger>
                      <TabsTrigger value="products">Products</TabsTrigger>
                      <TabsTrigger value="tests">Test Methods</TabsTrigger>
                      <TabsTrigger value="documents">Documents</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="requirements" className="space-y-4">
                      <div className="grid gap-3">
                        {spec.requirements.map((req, index) => (
                          <div key={index} className="border rounded-lg p-3 bg-gray-50">
                            <div className="flex justify-between items-start mb-1">
                              <span className="font-medium text-sm">{req.property}</span>
                              <Badge variant="outline" className="text-xs">
                                {req.testMethod}
                              </Badge>
                            </div>
                            <span className="text-sm text-gray-600">{req.requirement}</span>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="products" className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-3">
                        {spec.applicableProducts.map((product, index) => (
                          <div key={index} className="flex items-center gap-2 p-3 border rounded-lg">
                            <Truck className="w-4 h-4 text-green-600" />
                            <span className="font-medium">{product}</span>
                            <Button size="sm" variant="ghost" className="ml-auto">
                              <ExternalLink className="w-3 h-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="tests" className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-3">
                        {spec.testMethods.map((method, index) => (
                          <div key={index} className="flex items-center gap-2 p-3 border rounded-lg">
                            <Scale className="w-4 h-4 text-blue-600" />
                            <span className="font-medium">{method}</span>
                            <Button size="sm" variant="ghost" className="ml-auto">
                              <ExternalLink className="w-3 h-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="documents" className="space-y-4">
                      <div className="space-y-3">
                        {spec.documents.map((doc, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                              {getDocumentIcon(doc.type)}
                              <div>
                                <div className="font-medium">{doc.name}</div>
                                <div className="text-sm text-gray-600 capitalize">
                                  {doc.type.replace('-', ' ')} • {doc.size}
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="focus-ring">
                                <Download className="w-3 h-3 mr-1" />
                                Download
                              </Button>
                              <Button size="sm" variant="ghost" className="focus-ring">
                                <ExternalLink className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* Quick Actions */}
                  <div className="flex gap-3 mt-6 pt-4 border-t">
                    <Button className="focus-ring">
                      <Download className="w-4 h-4 mr-2" />
                      Download Complete Package
                    </Button>
                    <Button variant="outline" className="focus-ring">
                      <Calendar className="w-4 h-4 mr-2" />
                      View Update History
                    </Button>
                    <Button variant="outline" className="focus-ring">
                      <Globe className="w-4 h-4 mr-2" />
                      Compare with Other States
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
              <p className="text-gray-600 mb-4">Try adjusting your filter selection</p>
              <Button 
                variant="outline"
                onClick={() => { 
                  setSelectedCategory('All Categories'); 
                  setSelectedStatus('All Status'); 
                }}
                className="focus-ring"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>

        {/* Summary Information */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-green-50 rounded-lg p-6">
              <Building className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-green-600 mb-1">
                {specifications.filter(s => s.status === 'current').length}
              </div>
              <div className="text-sm text-gray-600">Current Specifications</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-6">
              <Scale className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-blue-600 mb-1">
                {new Set(specifications.flatMap(s => s.testMethods)).size}
              </div>
              <div className="text-sm text-gray-600">Test Methods</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-6">
              <FileText className="w-8 h-8 text-orange-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-orange-600 mb-1">
                {specifications.reduce((acc, s) => acc + s.documents.length, 0)}
              </div>
              <div className="text-sm text-gray-600">Available Documents</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
