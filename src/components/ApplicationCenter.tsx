"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Clock, Layers, AlertTriangle } from 'lucide-react';
import { applicationGuides } from '@/lib/fixtures';

export default function ApplicationCenter() {
  const guide = applicationGuides[0]; // Using the first guide as an example

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Application Center
                </h2>
                <p className="text-xl text-gray-600">
                  Step-by-step guidance for every application. Get coverage rates, 
                  timing details, and troubleshooting tips from our field experts.
                </p>
              </div>

              {/* Key Features */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Layers className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Step-by-Step</h3>
                    <p className="text-sm text-gray-600">Detailed application procedures</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Traffic-Ready Times</h3>
                    <p className="text-sm text-gray-600">Know when surfaces are ready</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Troubleshooting</h3>
                    <p className="text-sm text-gray-600">Prevent and solve common issues</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Layers className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Coverage Rates</h3>
                    <p className="text-sm text-gray-600">Accurate material calculations</p>
                  </div>
                </div>
              </div>

              <Button size="lg" className="focus-ring">
                Open Application Center
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            {/* Preview Card */}
            <div>
              <Card className="shadow-lg border-0 bg-gradient-to-br from-gray-50 to-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-primary/10 rounded flex items-center justify-center">
                      <div className="w-3 h-3 bg-primary rounded-sm"></div>
                    </div>
                    {guide.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Steps Preview */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Application Steps:</h4>
                    <ul className="space-y-1">
                      {guide.steps.slice(0, 3).map((step, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="w-5 h-5 bg-primary/10 text-primary text-xs font-medium rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                      <li className="text-sm text-gray-400 ml-7">
                        +{guide.steps.length - 3} more steps...
                      </li>
                    </ul>
                  </div>

                  {/* Quick Facts */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                    <div>
                      <div className="text-xs font-medium text-gray-500 mb-1">Coverage</div>
                      <div className="text-sm font-medium text-gray-900">{guide.coverageRate}</div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-gray-500 mb-1">Traffic Ready</div>
                      <div className="text-sm font-medium text-gray-900">{guide.trafficReady}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
