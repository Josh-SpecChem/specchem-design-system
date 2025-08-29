"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { ArrowRight, FileText, Download, Search, Filter, ChevronDown } from 'lucide-react';

// Extended product data for the grid
const productData = [
  {
    id: "cure-seal-25",
    name: "Cure & Seal 25%",
    description: "Concrete curing compound and sealer in one application",
    coverage: "150-200 sq ft/gal",
    dotApproved: true,
    vocCompliant: true,
    applications: ["Bridge Decks", "Parking Structures", "Sidewalks"],
    features: ["Single application", "VOC compliant", "DOT approved"],
    dataSheetUrl: "#"
  },
  {
    id: "cure-seal-30", 
    name: "Cure & Seal 30%",
    description: "High-solids curing compound for heavy-duty applications",
    coverage: "125-175 sq ft/gal",
    dotApproved: true,
    vocCompliant: false,
    applications: ["Industrial Floors", "Bridge Decks", "Highways"],
    features: ["Maximum protection", "High solids", "Industrial grade"],
    dataSheetUrl: "#"
  },
  {
    id: "water-based-cure-seal",
    name: "Water-Based Cure & Seal",
    description: "Environmentally friendly curing and sealing solution",
    coverage: "200-250 sq ft/gal",
    dotApproved: true,
    vocCompliant: true,
    applications: ["Commercial Buildings", "Residential", "Green Projects"],
    features: ["Low VOC", "Water cleanup", "LEED friendly"],
    dataSheetUrl: "#"
  },
  {
    id: "quick-cure",
    name: "Quick Cure",
    description: "Fast-acting curing compound for rapid construction",
    coverage: "175-225 sq ft/gal",
    dotApproved: false,
    vocCompliant: true,
    applications: ["Fast Track Construction", "Emergency Repairs", "Cold Weather"],
    features: ["Fast acting", "Cold weather", "Rapid strength gain"],
    dataSheetUrl: "#"
  },
  {
    id: "penetrating-sealer",
    name: "Penetrating Sealer",
    description: "Deep-penetrating concrete sealer for long-term protection",
    coverage: "100-150 sq ft/gal",
    dotApproved: true,
    vocCompliant: true,
    applications: ["Parking Garages", "Marine Structures", "Salt Exposure"],
    features: ["Deep penetration", "Chloride protection", "Invisible finish"],
    dataSheetUrl: "#"
  },
  {
    id: "film-forming-sealer",
    name: "Film-Forming Sealer",
    description: "Surface sealer that forms protective film barrier",
    coverage: "200-300 sq ft/gal",
    dotApproved: false,
    vocCompliant: true,
    applications: ["Decorative Concrete", "Stamped Concrete", "Indoor Floors"],
    features: ["Gloss enhancement", "Easy application", "Quick dry"],
    dataSheetUrl: "#"
  }
];

const filterOptions = {
  dotApproved: "DOT Approved",
  vocCompliant: "VOC Compliant", 
  applications: "All Applications"
};

export default function ProductGrid() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All Products');
  
  const filteredProducts = productData.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = true;
    if (selectedFilter === 'DOT Approved') {
      matchesFilter = product.dotApproved;
    } else if (selectedFilter === 'VOC Compliant') {
      matchesFilter = product.vocCompliant;
    }
    
    return matchesSearch && matchesFilter;
  });

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Product Selection
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the right product for your specific application. All products include 
            detailed specifications, application guides, and technical support.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 focus-ring"
              />
            </div>

            {/* Filter Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="min-w-[150px] justify-between focus-ring">
                  <Filter className="w-4 h-4 mr-2" />
                  {selectedFilter}
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuItem onClick={() => setSelectedFilter('All Products')}>
                  All Products
                </DropdownMenuItem>
                {Object.entries(filterOptions).map(([key, label]) => (
                  <DropdownMenuItem key={key} onClick={() => setSelectedFilter(label)}>
                    {label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Product Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-smooth">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex flex-wrap gap-1">
                      {product.dotApproved && (
                        <Badge className="bg-green-100 text-green-800 text-xs">DOT Approved</Badge>
                      )}
                      {product.vocCompliant && (
                        <Badge className="bg-blue-100 text-blue-800 text-xs">VOC Compliant</Badge>
                      )}
                    </div>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-smooth">
                    {product.name}
                  </CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Coverage */}
                  <div className="text-sm">
                    <span className="font-medium text-gray-700">Coverage: </span>
                    <span className="text-gray-600">{product.coverage}</span>
                  </div>

                  {/* Applications */}
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Applications:</div>
                    <div className="flex flex-wrap gap-1">
                      {product.applications.slice(0, 2).map((app, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {app}
                        </Badge>
                      ))}
                      {product.applications.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{product.applications.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Key Features:</div>
                    <ul className="space-y-1">
                      {product.features.slice(0, 2).map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                          <div className="w-1 h-1 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1 focus-ring">
                      View Details
                      <ArrowRight className="ml-1 w-3 h-3" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="focus-ring"
                      title="Download Data Sheet"
                    >
                      <FileText className="w-3 h-3" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="focus-ring"
                      title="Download SDS"
                    >
                      <Download className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 mb-4">No products found matching your criteria.</div>
              <Button 
                variant="outline" 
                onClick={() => { setSearchTerm(''); setSelectedFilter('All Products'); }}
                className="focus-ring"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Need help selecting the right product for your application?
          </p>
          <Button size="lg" variant="outline" className="border-2 focus-ring">
            Contact Technical Support
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
