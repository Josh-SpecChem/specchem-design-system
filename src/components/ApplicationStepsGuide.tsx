"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  CheckCircle, 
  AlertTriangle,
  Clock,
  Thermometer,
  Droplets,
  Wind,
  Eye,
  Download,
  Play
} from 'lucide-react';

const applicationSteps = [
  {
    id: "assessment",
    number: "01",
    title: "Project Assessment",
    description: "Evaluate substrate, environmental conditions, and project requirements",
    duration: "30-60 minutes",
    critical: true,
    checklist: [
      "Identify concrete age and condition",
      "Test surface moisture content",
      "Check for contamination or previous coatings", 
      "Document environmental conditions",
      "Review project specifications and timelines"
    ],
    tools: ["Moisture meter", "Surface profile gauge", "pH test strips"],
    warnings: [
      "Do not proceed on wet or contaminated surfaces",
      "Verify temperature and humidity are within spec"
    ]
  },
  {
    id: "surface-prep",
    number: "02", 
    title: "Surface Preparation",
    description: "Clean and prepare concrete surface for optimal adhesion",
    duration: "2-4 hours",
    critical: true,
    checklist: [
      "Remove all loose material, dirt, and debris",
      "Degrease surface if oil/grease contamination present",
      "Repair cracks and surface defects",
      "Test pull-off adhesion in multiple areas",
      "Allow proper cure time for repairs"
    ],
    tools: ["Pressure washer", "Degreasing agents", "Repair compounds", "Adhesion tester"],
    warnings: [
      "Inadequate surface prep is the #1 cause of coating failure",
      "All repairs must cure completely before coating application"
    ]
  },
  {
    id: "product-selection",
    number: "03",
    title: "Product Selection & Prep",
    description: "Choose appropriate product and prepare for application",
    duration: "30-45 minutes", 
    critical: false,
    checklist: [
      "Select product based on assessment results",
      "Calculate coverage requirements",
      "Mix product according to manufacturer instructions",
      "Strain product if required",
      "Verify pot life and working time"
    ],
    tools: ["Mixing equipment", "Strainer", "Coverage calculator"],
    warnings: [
      "Do not exceed pot life - discard expired material",
      "Follow mixing ratios exactly for optimal performance"
    ]
  },
  {
    id: "application",
    number: "04",
    title: "Product Application", 
    description: "Apply product using proper technique and coverage rate",
    duration: "1-3 hours",
    critical: true,
    checklist: [
      "Verify environmental conditions are still acceptable",
      "Apply product at specified coverage rate",
      "Maintain wet edge to avoid lap marks",
      "Back-roll if specified in product instructions",
      "Monitor for uniform coverage and thickness"
    ],
    tools: ["Low-pressure sprayer", "Roller and tray", "Coverage meter"],
    warnings: [
      "Weather changes can affect application - monitor continuously",
      "Insufficient coverage will reduce performance"
    ]
  },
  {
    id: "curing",
    number: "05",
    title: "Curing & Protection",
    description: "Protect application during cure and verify performance",
    duration: "24-72 hours",
    critical: true,
    checklist: [
      "Protect from rain for minimum cure period",
      "Restrict foot and vehicle traffic as specified",
      "Monitor cure progress in varying weather",
      "Perform quality checks after initial cure",
      "Document completion and any issues"
    ],
    tools: ["Barricades", "Signage", "Weather monitoring"],
    warnings: [
      "Rain during initial cure can cause permanent damage",
      "Premature loading can compromise long-term performance"
    ]
  }
];

const environmentalFactors = [
  {
    factor: "Temperature",
    icon: <Thermometer className="w-5 h-5" />,
    optimal: "50-85°F",
    acceptable: "40-90°F", 
    critical: "Above 32°F",
    impact: "Affects cure rate and product flow"
  },
  {
    factor: "Humidity",
    icon: <Droplets className="w-5 h-5" />,
    optimal: "40-60% RH",
    acceptable: "30-85% RH",
    critical: "Below 90% RH", 
    impact: "High humidity slows cure, low humidity causes rapid skinning"
  },
  {
    factor: "Wind Speed",
    icon: <Wind className="w-5 h-5" />,
    optimal: "0-5 mph",
    acceptable: "0-15 mph",
    critical: "Below 25 mph",
    impact: "High wind accelerates solvent loss and can cause spray drift"
  },
  {
    factor: "Surface Temp",
    icon: <Thermometer className="w-5 h-5" />,
    optimal: "50-80°F", 
    acceptable: "40-90°F",
    critical: "Above 32°F",
    impact: "Hot surfaces cause rapid cure, cold surfaces slow cure"
  }
];

export default function ApplicationStepsGuide() {
  const [activeStep, setActiveStep] = useState("assessment");
  const [showEnvironmental, setShowEnvironmental] = useState(false);

  const currentStep = applicationSteps.find(step => step.id === activeStep);

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Step-by-Step Application Guide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Follow our proven 5-step process for successful application results. 
            Each step includes detailed checklists, required tools, and critical warnings.
          </p>
        </div>

        {/* Environmental Conditions Toggle */}
        <div className="max-w-6xl mx-auto mb-8">
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-blue-900">Environmental Conditions</h3>
                    <p className="text-sm text-blue-700">Critical for application success</p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowEnvironmental(!showEnvironmental)}
                  className="border-blue-300 text-blue-700 hover:bg-blue-100 focus-ring"
                >
                  {showEnvironmental ? 'Hide' : 'Show'} Conditions
                  <ArrowRight className={`ml-1 w-3 h-3 transition-transform ${showEnvironmental ? 'rotate-90' : ''}`} />
                </Button>
              </div>
              
              {showEnvironmental && (
                <div className="mt-4 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {environmentalFactors.map((env, index) => (
                    <div key={index} className="bg-white p-3 rounded border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="text-blue-600">{env.icon}</div>
                        <h4 className="font-medium text-blue-900">{env.factor}</h4>
                      </div>
                      <div className="space-y-1 text-xs">
                        <div><span className="text-green-700 font-medium">Optimal:</span> {env.optimal}</div>
                        <div><span className="text-yellow-700 font-medium">Acceptable:</span> {env.acceptable}</div>
                        <div><span className="text-red-700 font-medium">Critical:</span> {env.critical}</div>
                      </div>
                      <p className="text-xs text-gray-600 mt-2">{env.impact}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Step Navigation */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="flex flex-wrap justify-center gap-2">
            {applicationSteps.map((step) => (
              <Button
                key={step.id}
                variant={activeStep === step.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveStep(step.id)}
                className={`focus-ring ${activeStep === step.id ? 'bg-primary' : ''}`}
              >
                <span className="font-bold mr-2">{step.number}</span>
                <span className="hidden sm:inline">{step.title}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Active Step Content */}
        {currentStep && (
          <div className="max-w-6xl mx-auto">
            <Card className="mb-8">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${currentStep.critical ? 'bg-red-500' : 'bg-blue-500'}`}>
                    {currentStep.number}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-2xl">{currentStep.title}</CardTitle>
                      {currentStep.critical && (
                        <Badge className="bg-red-100 text-red-800">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          Critical Step
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="text-lg">
                      {currentStep.description}
                    </CardDescription>
                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>Estimated time: {currentStep.duration}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Checklist */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Checklist
                  </h4>
                  <div className="space-y-2">
                    {currentStep.checklist.map((item, index) => (
                      <div key={index} className="flex items-start gap-3 p-2 rounded border border-gray-100">
                        <input 
                          type="checkbox" 
                          className="mt-1 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Required Tools */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Required Tools & Equipment</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentStep.tools.map((tool, index) => (
                      <Badge key={index} variant="outline" className="text-sm">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Warnings */}
                {currentStep.warnings.length > 0 && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      Important Warnings
                    </h4>
                    <ul className="space-y-1">
                      {currentStep.warnings.map((warning, index) => (
                        <li key={index} className="text-sm text-yellow-800 flex items-start gap-2">
                          <div className="w-1 h-1 bg-yellow-600 rounded-full flex-shrink-0 mt-2"></div>
                          {warning}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <Button 
                variant="outline" 
                disabled={currentStep.number === "01"}
                onClick={() => {
                  const currentIndex = applicationSteps.findIndex(s => s.id === activeStep);
                  if (currentIndex > 0) setActiveStep(applicationSteps[currentIndex - 1].id);
                }}
                className="focus-ring"
              >
                Previous Step
              </Button>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="focus-ring">
                  <Download className="w-3 h-3 mr-1" />
                  Download Guide
                </Button>
                <Button variant="outline" size="sm" className="focus-ring">
                  <Play className="w-3 h-3 mr-1" />
                  Watch Video
                </Button>
              </div>

              <Button 
                disabled={currentStep.number === "05"}
                onClick={() => {
                  const currentIndex = applicationSteps.findIndex(s => s.id === activeStep);
                  if (currentIndex < applicationSteps.length - 1) setActiveStep(applicationSteps[currentIndex + 1].id);
                }}
                className="focus-ring"
              >
                Next Step
                <ArrowRight className="ml-1 w-3 h-3" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
