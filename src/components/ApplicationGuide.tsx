"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  CheckCircle, 
  AlertTriangle, 
  Thermometer, 
  Droplets, 
  Clock, 
  Calculator,
  Download,
  Play,
  ExternalLink
} from 'lucide-react';

const applicationData = {
  preparation: {
    title: "Surface Preparation",
    icon: <CheckCircle className="w-5 h-5" />,
    steps: [
      {
        step: "1",
        title: "Surface Cleaning",
        description: "Remove all dirt, oil, grease, and loose material from concrete surface",
        critical: true,
        details: ["Use appropriate degreasing agents", "Allow complete drying", "Test for residue"]
      },
      {
        step: "2", 
        title: "Repair Defects",
        description: "Fill cracks and holes with appropriate concrete repair materials",
        critical: false,
        details: ["Use compatible repair compounds", "Allow proper cure time", "Sand smooth if needed"]
      },
      {
        step: "3",
        title: "Moisture Testing",
        description: "Verify concrete moisture content is within specification",
        critical: true,
        details: ["Use calibrated moisture meter", "Test multiple locations", "Document readings"]
      }
    ]
  },
  application: {
    title: "Application Process",
    icon: <Droplets className="w-5 h-5" />,
    steps: [
      {
        step: "1",
        title: "Environmental Conditions",
        description: "Verify temperature and humidity are within acceptable range",
        critical: true,
        details: ["Air temp: 40-90°F", "Surface temp: 40-90°F", "Relative humidity: <85%"]
      },
      {
        step: "2",
        title: "Product Preparation", 
        description: "Mix product thoroughly and strain if necessary",
        critical: true,
        details: ["Stir for minimum 2 minutes", "Strain through fine mesh", "Use within pot life"]
      },
      {
        step: "3",
        title: "Application Method",
        description: "Apply using recommended method at specified coverage rate",
        critical: true,
        details: ["Low-pressure spray preferred", "Back-roll if specified", "Maintain wet edge"]
      },
      {
        step: "4",
        title: "Coverage Verification",
        description: "Monitor coverage rate and adjust application as needed",
        critical: false,
        details: ["Use coverage calculator", "Apply test patches", "Document actual coverage"]
      }
    ]
  },
  curing: {
    title: "Curing & Protection",
    icon: <Clock className="w-5 h-5" />,
    steps: [
      {
        step: "1",
        title: "Initial Cure Period",
        description: "Protect from rain and foot traffic during initial cure",
        critical: true,
        details: ["Minimum 4 hours", "Temperature dependent", "Monitor weather conditions"]
      },
      {
        step: "2",
        title: "Full Cure Achievement",
        description: "Allow complete cure before heavy traffic or loading",
        critical: true,
        details: ["Minimum 24 hours", "7 days for full strength", "Temperature affects cure time"]
      },
      {
        step: "3",
        title: "Performance Verification",
        description: "Test performance characteristics after full cure",
        critical: false,
        details: ["Water absorption test", "Visual inspection", "Document results"]
      }
    ]
  }
};

const specifications = [
  { label: "Application Temperature", value: "40-90°F (4-32°C)", icon: <Thermometer className="w-4 h-4" /> },
  { label: "Humidity", value: "< 85% RH", icon: <Droplets className="w-4 h-4" /> },
  { label: "Coverage Rate", value: "150-200 sq ft/gal", icon: <Calculator className="w-4 h-4" /> },
  { label: "Cure Time", value: "4-24 hours", icon: <Clock className="w-4 h-4" /> }
];

const tools = [
  { name: "Low-pressure sprayer", required: true },
  { name: "Paint roller with extension", required: true },
  { name: "Paint tray", required: true },
  { name: "Drop cloths", required: true },
  { name: "Moisture meter", required: false },
  { name: "Coverage calculator", required: false }
];

const safetyItems = [
  "Safety glasses or goggles",
  "Chemical-resistant gloves",
  "Long sleeves and pants", 
  "Non-slip footwear",
  "Respirator if required",
  "First aid kit nearby"
];

export default function ApplicationGuide() {
  const [activeTab, setActiveTab] = useState("preparation");

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Application Guide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Follow our step-by-step application guide for optimal results. 
            Proper preparation and application are critical for product performance.
          </p>
        </div>

        {/* Quick Specs */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                Application Specifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {specifications.map((spec, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="text-primary">{spec.icon}</div>
                    <div>
                      <div className="text-sm font-medium text-gray-700">{spec.label}</div>
                      <div className="text-sm text-gray-600">{spec.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Application Guide */}
        <div className="max-w-6xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              {Object.entries(applicationData).map(([key, data]) => (
                <TabsTrigger 
                  key={key} 
                  value={key} 
                  className="flex items-center gap-2 focus-ring"
                >
                  {data.icon}
                  <span className="hidden sm:inline">{data.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(applicationData).map(([key, data]) => (
              <TabsContent key={key} value={key} className="space-y-6">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{data.title}</h3>
                  <p className="text-gray-600">
                    Critical steps for proper {data.title.toLowerCase()}
                  </p>
                </div>

                <div className="grid gap-6">
                  {data.steps.map((step, index) => (
                    <Card key={index} className={`${step.critical ? 'border-l-4 border-l-red-500' : 'border-l-4 border-l-blue-500'}`}>
                      <CardHeader>
                        <div className="flex items-start gap-4">
                          <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${step.critical ? 'bg-red-500' : 'bg-blue-500'}`}>
                            {step.step}
                          </div>
                          <div className="flex-1">
                            <CardTitle className="flex items-center gap-2">
                              {step.title}
                              {step.critical && (
                                <Badge className="bg-red-100 text-red-800 text-xs">
                                  <AlertTriangle className="w-3 h-3 mr-1" />
                                  Critical
                                </Badge>
                              )}
                            </CardTitle>
                            <CardDescription className="mt-1">
                              {step.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent>
                        <ul className="space-y-2">
                          {step.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-start gap-2 text-sm text-gray-600">
                              <div className="w-1 h-1 bg-gray-400 rounded-full flex-shrink-0 mt-2"></div>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Tools & Safety */}
        <div className="max-w-6xl mx-auto mt-16">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Required Tools */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-primary" />
                  Required Tools & Equipment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tools.map((tool, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${tool.required ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                      <span className="text-sm">{tool.name}</span>
                      {tool.required && (
                        <Badge className="bg-red-100 text-red-800 text-xs ml-auto">Required</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Safety Equipment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  Safety Equipment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {safetyItems.map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Resources */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Additional Resources</CardTitle>
              <CardDescription className="text-center">
                Download guides, watch videos, and access technical support
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 focus-ring">
                  <Download className="w-6 h-6 text-primary" />
                  <div className="text-center">
                    <div className="font-medium">Installation Guide</div>
                    <div className="text-xs text-gray-500">PDF Download</div>
                  </div>
                </Button>

                <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 focus-ring">
                  <Play className="w-6 h-6 text-primary" />
                  <div className="text-center">
                    <div className="font-medium">Application Video</div>
                    <div className="text-xs text-gray-500">Step-by-step demo</div>
                  </div>
                </Button>

                <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 focus-ring">
                  <ExternalLink className="w-6 h-6 text-primary" />
                  <div className="text-center">
                    <div className="font-medium">Technical Support</div>
                    <div className="text-xs text-gray-500">Expert assistance</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
