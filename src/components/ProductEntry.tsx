"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, FileText } from 'lucide-react';
import { featuredProducts } from '@/lib/fixtures';

const productCategories = [
  'All Products',
  'Curing Compounds', 
  'Structural Repair',
  'Protective Coatings',
  'Protection'
];

export default function ProductEntry() {
  const [selectedCategory, setSelectedCategory] = useState('All Products');

  const filteredProducts = selectedCategory === 'All Products' 
    ? featuredProducts 
    : featuredProducts.filter(product => product.category === selectedCategory);

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Field-Tested Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional-grade concrete chemicals designed for real-world applications. 
            Get the job done right with products that deliver consistent performance.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-8">
          <div className="flex flex-wrap gap-2 p-1 bg-gray-100 rounded-lg">
            {productCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-smooth focus-ring ${
                  selectedCategory === category
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-smooth">
              <CardHeader className="p-0">
                <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg bg-gray-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center">
                      <div className="w-10 h-10 bg-primary rounded"></div>
                    </div>
                  </div>
                  <Badge className="absolute top-3 left-3 bg-white text-gray-700 hover:bg-white">
                    {product.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-lg mb-2 group-hover:text-primary transition-smooth">
                  {product.name}
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 mb-3">
                  {product.description}
                </CardDescription>
                <div className="text-sm font-medium text-primary mb-4">
                  {product.benefits}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 focus-ring">
                    {product.ctaText}
                    <ArrowRight className="ml-1 w-3 h-3" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="focus-ring"
                    title="Download Datasheet"
                  >
                    <FileText className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            className="border-2 focus-ring"
          >
            View All Products
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
