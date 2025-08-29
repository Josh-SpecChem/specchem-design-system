"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Calculator, 
  DollarSign, 
  Clock, 
  Users,
  FileText,
  Download,
  ArrowRight,
  Info
} from 'lucide-react';

interface CalculationResults {
  materialQuantity: number;
  materialCost: number;
  laborHours: number;
  laborCost: number;
  totalCost: number;
  applicationTime: string;
  crewSize: number;
}

const productOptions = [
  { id: "cure-seal-25", name: "Cure & Seal 25%", coverage: 175, costPerGallon: 45, laborRate: 0.85 },
  { id: "cure-seal-30", name: "Cure & Seal 30%", coverage: 150, costPerGallon: 52, laborRate: 0.90 },
  { id: "water-based", name: "Water-Based Cure & Seal", coverage: 225, costPerGallon: 38, laborRate: 0.80 },
  { id: "penetrating", name: "Penetrating Sealer", coverage: 125, costPerGallon: 48, laborRate: 1.00 },
  { id: "film-forming", name: "Film-Forming Sealer", coverage: 250, costPerGallon: 42, laborRate: 0.75 }
];

const applicationTypes = [
  { id: "bridge", name: "Bridge Deck", laborMultiplier: 1.3, complexity: "High" },
  { id: "parking", name: "Parking Structure", laborMultiplier: 1.1, complexity: "Medium" },
  { id: "industrial", name: "Industrial Floor", laborMultiplier: 1.0, complexity: "Medium" },
  { id: "sidewalk", name: "Sidewalk/Pathway", laborMultiplier: 0.9, complexity: "Low" },
  { id: "highway", name: "Highway Construction", laborMultiplier: 1.4, complexity: "High" }
];

export default function ProjectCalculator() {
  const [squareFootage, setSquareFootage] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [applicationType, setApplicationType] = useState<string>("");
  const [laborRate, setLaborRate] = useState<string>("85");
  const [results, setResults] = useState<CalculationResults | null>(null);

  useEffect(() => {
    const calculateProject = () => {
      if (!squareFootage || !selectedProduct || !applicationType) return;

      const area = parseFloat(squareFootage);
      const product = productOptions.find(p => p.id === selectedProduct);
      const appType = applicationTypes.find(a => a.id === applicationType);
      const hourlyRate = parseFloat(laborRate);

      if (!product || !appType) return;

      // Material calculations
      const gallonsNeeded = Math.ceil(area / product.coverage);
      const materialCost = gallonsNeeded * product.costPerGallon;

      // Labor calculations  
      const baseHours = (area / 1000) * product.laborRate;
      const adjustedHours = baseHours * appType.laborMultiplier;
      const laborCost = adjustedHours * hourlyRate;

      // Crew and time calculations
      const crewSize = area > 5000 ? 3 : area > 2000 ? 2 : 1;
      const applicationHours = adjustedHours / crewSize;
      const days = Math.ceil(applicationHours / 8);
      const remainingHours = applicationHours % 8;
      
      let timeString = "";
      if (days > 0) {
        timeString = `${days} day${days > 1 ? 's' : ''}`;
        if (remainingHours > 0) {
          timeString += `, ${Math.ceil(remainingHours)} hours`;
        }
      } else {
        timeString = `${Math.ceil(applicationHours)} hours`;
      }

      setResults({
        materialQuantity: gallonsNeeded,
        materialCost,
        laborHours: adjustedHours,
        laborCost,
        totalCost: materialCost + laborCost,
        applicationTime: timeString,
        crewSize
      });
    };

    if (squareFootage && selectedProduct && applicationType) {
      calculateProject();
    }
  }, [squareFootage, selectedProduct, applicationType, laborRate]);

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Project Calculator
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get accurate estimates for materials, labor, and timeline. 
            Our calculator considers application complexity, crew size, and local conditions.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-primary" />
                  Project Parameters
                </CardTitle>
                <CardDescription>
                  Enter your project details for customized estimates
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Square Footage */}
                <div className="space-y-2">
                  <Label htmlFor="area">Area to Cover (sq ft)</Label>
                  <Input
                    id="area"
                    type="number"
                    placeholder="Enter square footage"
                    value={squareFootage}
                    onChange={(e) => setSquareFootage(e.target.value)}
                    className="focus-ring"
                  />
                </div>

                {/* Product Selection */}
                <div className="space-y-2">
                  <Label>Product Type</Label>
                  <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                    <SelectTrigger className="focus-ring">
                      <SelectValue placeholder="Select product type" />
                    </SelectTrigger>
                    <SelectContent>
                      {productOptions.map((product) => (
                        <SelectItem key={product.id} value={product.id}>
                          <div className="flex flex-col">
                            <span>{product.name}</span>
                            <span className="text-xs text-gray-500">
                              {product.coverage} sq ft/gal • ${product.costPerGallon}/gal
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Application Type */}
                <div className="space-y-2">
                  <Label>Application Type</Label>
                  <Select value={applicationType} onValueChange={setApplicationType}>
                    <SelectTrigger className="focus-ring">
                      <SelectValue placeholder="Select application type" />
                    </SelectTrigger>
                    <SelectContent>
                      {applicationTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          <div className="flex flex-col">
                            <span>{type.name}</span>
                            <span className="text-xs text-gray-500">
                              {type.complexity} complexity
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Labor Rate */}
                <div className="space-y-2">
                  <Label htmlFor="labor-rate">Labor Rate ($/hour)</Label>
                  <Input
                    id="labor-rate"
                    type="number"
                    value={laborRate}
                    onChange={(e) => setLaborRate(e.target.value)}
                    className="focus-ring"
                  />
                  <p className="text-xs text-gray-500">
                    Adjust based on local market rates
                  </p>
                </div>

                {/* Calculate Button */}
                <Button 
                  disabled={!squareFootage || !selectedProduct || !applicationType}
                  className="w-full focus-ring"
                >
                  Calculate Project
                  <Calculator className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Results */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Project Estimate
                </CardTitle>
                <CardDescription>
                  Detailed breakdown of materials, labor, and timeline
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                {results ? (
                  <div className="space-y-6">
                    {/* Summary Cards */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-primary/5 p-4 rounded-lg text-center">
                        <DollarSign className="w-6 h-6 text-primary mx-auto mb-2" />
                        <div className="text-2xl font-bold text-gray-900">
                          ${results.totalCost.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Total Cost</div>
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg text-center">
                        <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-gray-900">
                          {results.applicationTime}
                        </div>
                        <div className="text-sm text-gray-600">Application Time</div>
                      </div>
                    </div>

                    {/* Detailed Breakdown */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">Cost Breakdown</h4>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <div>
                            <div className="font-medium">Materials</div>
                            <div className="text-sm text-gray-600">
                              {results.materialQuantity} gallons needed
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">${results.materialCost.toLocaleString()}</div>
                          </div>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <div>
                            <div className="font-medium">Labor</div>
                            <div className="text-sm text-gray-600">
                              {results.laborHours.toFixed(1)} hours • {results.crewSize} person crew
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">${results.laborCost.toLocaleString()}</div>
                          </div>
                        </div>

                        <div className="border-t pt-3">
                          <div className="flex justify-between items-center">
                            <div className="font-bold text-lg">Total Project Cost</div>
                            <div className="font-bold text-lg text-primary">
                              ${results.totalCost.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Additional Info */}
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-start gap-2">
                        <Info className="w-4 h-4 text-blue-600 mt-0.5" />
                        <div className="text-sm text-blue-800">
                          <div className="font-medium mb-1">Estimate Notes:</div>
                          <ul className="space-y-1 text-xs">
                            <li>• Prices include 10% waste factor</li>
                            <li>• Labor rates vary by region and contractor</li>
                            <li>• Weather delays not included</li>
                            <li>• Surface preparation costs separate</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1 focus-ring">
                        <Download className="w-4 h-4 mr-2" />
                        Download Estimate
                      </Button>
                      <Button className="flex-1 focus-ring">
                        Get Quote
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <Calculator className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Enter project parameters to see estimate</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="max-w-4xl mx-auto mt-16 text-center">
          <Card className="bg-gradient-to-r from-gray-50 to-white">
            <CardContent className="py-8">
              <Users className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Need Help with Your Estimate?
              </h3>
              <p className="text-gray-600 mb-4">
                Our application specialists can provide detailed quotes and technical guidance
              </p>
              <Button size="lg" className="focus-ring">
                Contact Application Specialist
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
