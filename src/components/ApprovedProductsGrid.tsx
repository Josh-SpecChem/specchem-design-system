"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Filter,
  Download,
  ExternalLink,
  CheckCircle,
  AlertTriangle,
  Calendar,
  Package,
  FileText,
  Truck,
  ShieldCheck,
  Star
} from 'lucide-react';

interface ApprovedProduct {
  id: string;
  name: string;
  category: string;
  approvalNumber: string;
  approvalDate: string;
  expirationDate: string;
  status: 'active' | 'pending' | 'expired';
  specifications: string[];
  applications: string[];
  dataSheet: string;
  featured: boolean;
  requirements: string[];
}

const approvedProducts: ApprovedProduct[] = [
  {
    id: "1",
    name: "SpecWrap 1500",
    category: "Joint Sealers",
    approvalNumber: "TX-DOT-JS-2024-015",
    approvalDate: "2024-01-15",
    expirationDate: "2027-01-15",
    status: "active",
    specifications: ["ASTM D6690", "AASHTO M324"],
    applications: ["Concrete Pavements", "Bridge Decks", "Airport Runways"],
    dataSheet: "/docs/specwrap-1500-datasheet.pdf",
    featured: true,
    requirements: ["VOC Compliant", "Heat Resistant"]
  },
  {
    id: "2", 
    name: "CrackBond Pro",
    category: "Crack Fillers",
    approvalNumber: "TX-DOT-CF-2024-008",
    approvalDate: "2024-02-28", 
    expirationDate: "2027-02-28",
    status: "active",
    specifications: ["ASTM D6690", "ASTM D5893"],
    applications: ["Asphalt Repairs", "Preventive Maintenance"],
    dataSheet: "/docs/crackbond-pro-datasheet.pdf",
    featured: false,
    requirements: ["Low Temperature Performance"]
  },
  {
    id: "3",
    name: "SpecSeal Ultra",
    category: "Joint Sealers", 
    approvalNumber: "TX-DOT-JS-2023-042",
    approvalDate: "2023-08-10",
    expirationDate: "2026-08-10", 
    status: "active",
    specifications: ["ASTM D6690", "AASHTO M324", "ASTM D5893"],
    applications: ["Highway Joints", "Bridge Joints", "Expansion Joints"],
    dataSheet: "/docs/specseal-ultra-datasheet.pdf",
    featured: true,
    requirements: ["UV Stable", "High Traffic"]
  },
  {
    id: "4",
    name: "FlexiJoint 2000",
    category: "Joint Sealers",
    approvalNumber: "TX-DOT-JS-2024-003",
    approvalDate: "2024-03-15",
    expirationDate: "2027-03-15",
    status: "pending",
    specifications: ["ASTM D6690"],
    applications: ["Bridge Deck Joints", "Parking Structures"],
    dataSheet: "/docs/flexijoint-2000-datasheet.pdf", 
    featured: false,
    requirements: ["Movement Capability", "Chemical Resistance"]
  },
  {
    id: "5",
    name: "CrackStop Elite",
    category: "Crack Fillers",
    approvalNumber: "TX-DOT-CF-2023-025",
    approvalDate: "2023-11-20",
    expirationDate: "2026-11-20",
    status: "active",
    specifications: ["ASTM D6690", "ASTM D5893"],
    applications: ["Preventive Maintenance", "Crack Sealing"],
    dataSheet: "/docs/crackstop-elite-datasheet.pdf",
    featured: false,
    requirements: ["Polymer Modified", "Self-Leveling"]
  },
  {
    id: "6",
    name: "SpecBond Highway",
    category: "Adhesives",
    approvalNumber: "TX-DOT-AD-2024-012",
    approvalDate: "2024-01-30",
    expirationDate: "2027-01-30", 
    status: "active",
    specifications: ["ASTM C881", "AASHTO M235"],
    applications: ["Concrete Repair", "Structural Bonding"],
    dataSheet: "/docs/specbond-highway-datasheet.pdf",
    featured: true,
    requirements: ["High Strength", "Fast Cure"]
  }
];

const categories = ["All Categories", "Joint Sealers", "Crack Fillers", "Adhesives"];
const statusOptions = ["All Status", "Active", "Pending", "Expired"];

export default function ApprovedProductsGrid() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const filteredProducts = approvedProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.approvalNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.applications.some(app => app.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All Categories' || product.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All Status' || product.status === selectedStatus.toLowerCase();
    const matchesFeatured = !showFeaturedOnly || product.featured;
    return matchesSearch && matchesCategory && matchesStatus && matchesFeatured;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-3 h-3" />;
      case 'pending': return <AlertTriangle className="w-3 h-3" />;
      case 'expired': return <AlertTriangle className="w-3 h-3" />;
      default: return <FileText className="w-3 h-3" />;
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Approved Products Directory
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete listing of DOT-approved SpecChem products with approval numbers, 
            specifications, and current status information.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search products, approval numbers, or applications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 focus-ring"
              />
            </div>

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

            {/* Featured Toggle */}
            <Button
              variant={showFeaturedOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowFeaturedOnly(!showFeaturedOnly)}
              className="focus-ring"
            >
              <Star className="w-3 h-3 mr-1" />
              Featured Only
            </Button>
          </div>
        </div>

        {/* Results Summary */}
        <div className="max-w-6xl mx-auto mb-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {filteredProducts.length} of {approvedProducts.length} products
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="focus-ring">
                <Download className="w-3 h-3 mr-1" />
                Export List
              </Button>
              <Button variant="outline" size="sm" className="focus-ring">
                <Filter className="w-3 h-3 mr-1" />
                Advanced Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="relative hover:shadow-lg transition-smooth">
                {product.featured && (
                  <div className="absolute -top-2 -right-2 z-10">
                    <Badge className="bg-orange-500 text-white">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <CardTitle className="text-xl mb-1">{product.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Package className="w-4 h-4" />
                        {product.category}
                      </CardDescription>
                    </div>
                    <Badge className={`${getStatusColor(product.status)}`}>
                      {getStatusIcon(product.status)}
                      <span className="ml-1 capitalize">{product.status}</span>
                    </Badge>
                  </div>

                  {/* Approval Information */}
                  <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-green-600" />
                      <span className="font-medium text-sm">Approval #: {product.approvalNumber}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Approved: {product.approvalDate}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Expires: {product.expirationDate}
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Specifications */}
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Specifications:</div>
                    <div className="flex flex-wrap gap-1">
                      {product.specifications.map((spec, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Applications */}
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Applications:</div>
                    <div className="flex flex-wrap gap-1">
                      {product.applications.map((app, index) => (
                        <Badge key={index} className="bg-blue-100 text-blue-800 text-xs">
                          <Truck className="w-3 h-3 mr-1" />
                          {app}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Requirements */}
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Requirements:</div>
                    <div className="flex flex-wrap gap-1">
                      {product.requirements.map((req, index) => (
                        <Badge key={index} className="bg-green-100 text-green-800 text-xs">
                          {req}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1 focus-ring">
                      <FileText className="w-3 h-3 mr-1" />
                      Data Sheet
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 focus-ring">
                      <Download className="w-3 h-3 mr-1" />
                      Download
                    </Button>
                    <Button size="sm" variant="outline" className="focus-ring">
                      <ExternalLink className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search terms or filters</p>
              <Button 
                variant="outline"
                onClick={() => { 
                  setSearchTerm(''); 
                  setSelectedCategory('All Categories'); 
                  setSelectedStatus('All Status');
                  setShowFeaturedOnly(false); 
                }}
                className="focus-ring"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>

        {/* Summary Statistics */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-2xl font-bold text-green-600 mb-1">
                {approvedProducts.filter(p => p.status === 'active').length}
              </div>
              <div className="text-sm text-gray-600">Active Approvals</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-2xl font-bold text-blue-600 mb-1">
                {new Set(approvedProducts.map(p => p.category)).size}
              </div>
              <div className="text-sm text-gray-600">Product Categories</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-2xl font-bold text-orange-600 mb-1">
                {approvedProducts.filter(p => p.featured).length}
              </div>
              <div className="text-sm text-gray-600">Featured Products</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-2xl font-bold text-gray-600 mb-1">
                {new Set(approvedProducts.flatMap(p => p.specifications)).size}
              </div>
              <div className="text-sm text-gray-600">Specifications Met</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
