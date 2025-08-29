"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  MapPin,
  Filter,
  Calendar,
  FileText,
  CheckCircle,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

const stateData = [
  {
    code: "TX",
    name: "Texas",
    region: "South",
    approvedProducts: 28,
    lastUpdated: "2024-08-15",
    status: "current",
    specialRequirements: ["VOC Limits", "Heat Resistance"],
    popular: true
  },
  {
    code: "CA", 
    name: "California",
    region: "West",
    approvedProducts: 24,
    lastUpdated: "2024-07-30",
    status: "current", 
    specialRequirements: ["VOC Compliant", "CARB Approved"],
    popular: true
  },
  {
    code: "FL",
    name: "Florida", 
    region: "South",
    approvedProducts: 26,
    lastUpdated: "2024-08-10",
    status: "current",
    specialRequirements: ["Hurricane Resistance", "Salt Air"],
    popular: true
  },
  {
    code: "NY",
    name: "New York",
    region: "Northeast", 
    approvedProducts: 22,
    lastUpdated: "2024-07-25",
    status: "current",
    specialRequirements: ["Freeze-Thaw", "Deicing Salt"],
    popular: true
  },
  {
    code: "OH",
    name: "Ohio",
    region: "Midwest",
    approvedProducts: 19,
    lastUpdated: "2024-08-20",
    status: "updated",
    specialRequirements: ["Cold Weather", "Traffic Loading"],
    popular: false
  },
  {
    code: "MI",
    name: "Michigan", 
    region: "Midwest",
    approvedProducts: 21,
    lastUpdated: "2024-07-15",
    status: "current",
    specialRequirements: ["Freeze-Thaw", "Heavy Traffic"],
    popular: false
  },
  {
    code: "AZ",
    name: "Arizona",
    region: "West", 
    approvedProducts: 17,
    lastUpdated: "2024-07-28",
    status: "updated",
    specialRequirements: ["Extreme Heat", "UV Exposure"],
    popular: false
  },
  {
    code: "GA",
    name: "Georgia",
    region: "South",
    approvedProducts: 20,
    lastUpdated: "2024-06-30",
    status: "review",
    specialRequirements: ["Humidity", "Temperature Cycling"],
    popular: false
  }
];

const regions = ["All Regions", "Northeast", "South", "Midwest", "West"];

export default function StateSelector() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [showPopularOnly, setShowPopularOnly] = useState(false);

  const filteredStates = stateData.filter(state => {
    const matchesSearch = state.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         state.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === 'All Regions' || state.region === selectedRegion;
    const matchesPopular = !showPopularOnly || state.popular;
    return matchesSearch && matchesRegion && matchesPopular;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'current': return 'bg-green-100 text-green-800';
      case 'updated': return 'bg-blue-100 text-blue-800';
      case 'review': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'current': return <CheckCircle className="w-3 h-3" />;
      case 'updated': return <Calendar className="w-3 h-3" />;
      case 'review': return <AlertTriangle className="w-3 h-3" />;
      default: return <FileText className="w-3 h-3" />;
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Select Your State
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose your state to view DOT-approved products and current specifications. 
            Each state listing includes approval status, special requirements, and recent updates.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search states..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 focus-ring"
              />
            </div>

            {/* Region Filter */}
            <div className="flex gap-2">
              {regions.map((region) => (
                <Button
                  key={region}
                  variant={selectedRegion === region ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedRegion(region)}
                  className="focus-ring"
                >
                  {region}
                </Button>
              ))}
            </div>

            {/* Popular Toggle */}
            <Button
              variant={showPopularOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowPopularOnly(!showPopularOnly)}
              className="focus-ring"
            >
              <Filter className="w-3 h-3 mr-1" />
              Popular Only
            </Button>
          </div>
        </div>

        {/* States Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredStates.map((state) => (
              <Card 
                key={state.code} 
                className={`cursor-pointer transition-smooth ${
                  selectedState === state.code ? 'ring-2 ring-green-500 bg-green-50' : 'hover:shadow-lg'
                }`}
                onClick={() => setSelectedState(selectedState === state.code ? null : state.code)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-green-700">{state.code}</span>
                      </div>
                      {state.popular && (
                        <Badge className="bg-orange-100 text-orange-800 text-xs">Popular</Badge>
                      )}
                    </div>
                    <Badge className={`text-xs ${getStatusColor(state.status)}`}>
                      {getStatusIcon(state.status)}
                      <span className="ml-1 capitalize">{state.status}</span>
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{state.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {state.region} Region
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  {/* Approved Products Count */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Approved Products:</span>
                    <span className="font-bold text-green-600">{state.approvedProducts}</span>
                  </div>

                  {/* Last Updated */}
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    Updated: {state.lastUpdated}
                  </div>

                  {/* Special Requirements */}
                  <div>
                    <div className="text-xs font-medium text-gray-700 mb-1">Special Requirements:</div>
                    <div className="flex flex-wrap gap-1">
                      {state.specialRequirements.slice(0, 2).map((req, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {req}
                        </Badge>
                      ))}
                      {state.specialRequirements.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{state.specialRequirements.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* View Details Button */}
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full mt-3 focus-ring"
                  >
                    View Approvals
                    <ArrowRight className="ml-1 w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {filteredStates.length === 0 && (
            <div className="text-center py-12">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No states found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search terms or filters</p>
              <Button 
                variant="outline"
                onClick={() => { 
                  setSearchTerm(''); 
                  setSelectedRegion('All Regions'); 
                  setShowPopularOnly(false); 
                }}
                className="focus-ring"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>

        {/* Selected State Details */}
        {selectedState && (
          <div className="max-w-4xl mx-auto mt-12">
            {(() => {
              const state = stateData.find(s => s.code === selectedState);
              if (!state) return null;
              
              return (
                <Card className="border-2 border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-white">{state.code}</span>
                      </div>
                      {state.name} DOT Approvals
                    </CardTitle>
                    <CardDescription>
                      Complete listing of approved products and current specifications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6 mb-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{state.approvedProducts}</div>
                        <div className="text-sm text-gray-600">Approved Products</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{state.specialRequirements.length}</div>
                        <div className="text-sm text-gray-600">Special Requirements</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-600">{state.lastUpdated}</div>
                        <div className="text-sm text-gray-600">Last Updated</div>
                      </div>
                    </div>
                    
                    <div className="flex gap-3 justify-center">
                      <Button className="focus-ring">
                        View All Products
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                      <Button variant="outline" className="focus-ring">
                        <FileText className="mr-2 w-4 h-4" />
                        Download Spec Sheet
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })()}
          </div>
        )}
      </div>
    </section>
  );
}
