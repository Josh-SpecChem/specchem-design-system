"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ArrowLeft, Download, Target, MapPin } from 'lucide-react';
import { caseStudies } from '@/lib/fixtures';

export default function CaseStudies() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % caseStudies.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  const currentStudy = caseStudies[currentIndex];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Proven Field Results
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real projects, real results. See how SpecChem products deliver 
            reliable performance in demanding applications across diverse markets.
          </p>
        </div>

        {/* Case Study Carousel */}
        <div className="max-w-6xl mx-auto">
          <Card className="overflow-hidden shadow-lg border-0">
            <div className="grid lg:grid-cols-2">
              {/* Content */}
              <CardContent className="p-8 lg:p-12">
                <div className="space-y-6">
                  {/* Header */}
                  <div>
                    <Badge className="mb-3 bg-primary/10 text-primary hover:bg-primary/10">
                      {currentStudy.market}
                    </Badge>
                    <CardTitle className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                      {currentStudy.title}
                    </CardTitle>
                  </div>

                  {/* Challenge & Solution */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="flex items-center gap-2 font-semibold text-gray-900 mb-2">
                        <Target className="w-4 h-4 text-red-500" />
                        Challenge
                      </h4>
                      <p className="text-gray-600">{currentStudy.challenge}</p>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-semibold text-gray-900 mb-2">
                        <div className="w-4 h-4 bg-primary rounded-sm"></div>
                        SpecChem Solution
                      </h4>
                      <p className="text-gray-600">{currentStudy.solution}</p>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-semibold text-gray-900 mb-2">
                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                        Results
                      </h4>
                      <p className="text-gray-900 font-medium">{currentStudy.results}</p>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 pt-6 border-t border-gray-100">
                    {Object.entries(currentStudy.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-2xl font-bold text-primary">{value}</div>
                        <div className="text-xs font-medium text-gray-500 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="pt-4">
                    <Button className="focus-ring">
                      <Download className="mr-2 w-4 h-4" />
                      Download Case Study
                    </Button>
                  </div>
                </div>
              </CardContent>

              {/* Image/Visual */}
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 lg:min-h-[500px]">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-white/90 rounded-2xl shadow-lg flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto flex items-center justify-center">
                        <MapPin className="w-8 h-8 text-primary" />
                      </div>
                      <div className="text-sm font-medium text-gray-600">
                        Project Site
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <Button
              variant="outline"
              onClick={prevSlide}
              className="focus-ring"
              disabled={currentIndex === 0}
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Previous
            </Button>

            {/* Indicators */}
            <div className="flex gap-2">
              {caseStudies.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-smooth focus-ring ${
                    index === currentIndex 
                      ? 'bg-primary' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to case study ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              onClick={nextSlide}
              className="focus-ring"
              disabled={currentIndex === caseStudies.length - 1}
            >
              Next
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-2 focus-ring">
            View All Case Studies
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
