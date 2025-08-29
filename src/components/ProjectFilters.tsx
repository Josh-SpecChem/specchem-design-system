"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Filter,
  MapPin,
  Building,
  Calendar,
  DollarSign,
  Clock,
  TrendingUp,
  Sliders,
  X,
  ChevronDown,
  Search
} from 'lucide-react';

const filterCategories = {
  projectType: {
    label: "Project Type",
    options: [
      { value: "all", label: "All Types", count: 250 },
      { value: "infrastructure", label: "Infrastructure", count: 89 },
      { value: "aviation", label: "Aviation", count: 45 },
      { value: "marine", label: "Marine", count: 32 },
      { value: "industrial", label: "Industrial", count: 58 },
      { value: "municipal", label: "Municipal", count: 26 }
    ]
  },
  location: {
    label: "Location",
    options: [
      { value: "all", label: "All Locations", count: 250 },
      { value: "northeast", label: "Northeast", count: 67 },
      { value: "southeast", label: "Southeast", count: 58 },
      { value: "midwest", label: "Midwest", count: 45 },
      { value: "southwest", label: "Southwest", count: 42 },
      { value: "west", label: "West Coast", count: 38 }
    ]
  },
  projectValue: {
    label: "Project Value",
    options: [
      { value: "all", label: "All Values", count: 250 },
      { value: "small", label: "Under $10M", count: 95 },
      { value: "medium", label: "$10M - $50M", count: 89 },
      { value: "large", label: "$50M - $100M", count: 42 },
      { value: "xlarge", label: "Over $100M", count: 24 }
    ]
  },
  timeline: {
    label: "Project Timeline", 
    options: [
      { value: "all", label: "All Timelines", count: 250 },
      { value: "short", label: "Under 12 months", count: 78 },
      { value: "medium", label: "12-24 months", count: 95 },
      { value: "long", label: "24-36 months", count: 52 },
      { value: "extended", label: "Over 36 months", count: 25 }
    ]
  },
  year: {
    label: "Completion Year",
    options: [
      { value: "all", label: "All Years", count: 250 },
      { value: "2025", label: "2025", count: 45 },
      { value: "2024", label: "2024", count: 67 },
      { value: "2023", label: "2023", count: 58 },
      { value: "2022", label: "2022", count: 48 },
      { value: "older", label: "2021 & Earlier", count: 32 }
    ]
  },
  solution: {
    label: "Solution Type",
    options: [
      { value: "all", label: "All Solutions", count: 250 },
      { value: "joint-sealing", label: "Joint Sealing", count: 89 },
      { value: "crack-repair", label: "Crack Repair", count: 76 },
      { value: "surface-prep", label: "Surface Preparation", count: 45 },
      { value: "protective", label: "Protective Coatings", count: 28 },
      { value: "specialty", label: "Specialty Applications", count: 12 }
    ]
  }
};

const activeFilters = [
  { category: "projectType", value: "infrastructure", label: "Infrastructure" },
  { category: "location", value: "midwest", label: "Midwest" },
  { category: "projectValue", value: "large", label: "$50M - $100M" }
];

export default function ProjectFilters() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({
    projectType: "all",
    location: "all", 
    projectValue: "all",
    timeline: "all",
    year: "all",
    solution: "all"
  });
  const [openDropdowns, setOpenDropdowns] = useState<string[]>([]);

  const toggleDropdown = (category: string) => {
    setOpenDropdowns(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const updateFilter = (category: string, value: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      [category]: value
    }));
    setOpenDropdowns(prev => prev.filter(c => c !== category));
  };

  const clearAllFilters = () => {
    setSelectedFilters({
      projectType: "all",
      location: "all",
      projectValue: "all", 
      timeline: "all",
      year: "all",
      solution: "all"
    });
  };

  const removeFilter = (category: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      [category]: "all"
    }));
  };

  const getActiveFiltersCount = () => {
    return Object.values(selectedFilters).filter(value => value !== "all").length;
  };

  const getFilterIcon = (category: string) => {
    switch (category) {
      case 'projectType': return <Building className="w-4 h-4" />;
      case 'location': return <MapPin className="w-4 h-4" />;
      case 'projectValue': return <DollarSign className="w-4 h-4" />;
      case 'timeline': return <Clock className="w-4 h-4" />;
      case 'year': return <Calendar className="w-4 h-4" />;
      case 'solution': return <TrendingUp className="w-4 h-4" />;
      default: return <Filter className="w-4 h-4" />;
    }
  };

  return (
    <section className="py-8 bg-gray-50 border-b">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Filter Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h3 className="text-lg font-semibold text-gray-900">Filter Projects</h3>
              {getActiveFiltersCount() > 0 && (
                <Badge className="bg-orange-100 text-orange-800">
                  {getActiveFiltersCount()} active
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsExpanded(!isExpanded)}
                className="focus-ring"
              >
                <Sliders className="w-4 h-4 mr-2" />
                {isExpanded ? 'Hide Filters' : 'Show All Filters'}
              </Button>
              
              {getActiveFiltersCount() > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllFilters}
                  className="text-gray-600 hover:text-gray-900 focus-ring"
                >
                  Clear All
                </Button>
              )}
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            {Object.entries(filterCategories).slice(0, 3).map(([key, category]) => (
              <div key={key} className="relative">
                <Button
                  variant={selectedFilters[key] !== "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleDropdown(key)}
                  className="focus-ring"
                >
                  {getFilterIcon(key)}
                  <span className="ml-2">
                    {selectedFilters[key] === "all" 
                      ? category.label 
                      : category.options.find(opt => opt.value === selectedFilters[key])?.label
                    }
                  </span>
                  <ChevronDown className="w-3 h-3 ml-1" />
                </Button>

                {openDropdowns.includes(key) && (
                  <Card className="absolute top-full left-0 mt-1 z-10 w-64 shadow-lg">
                    <CardContent className="p-3">
                      <div className="space-y-1">
                        {category.options.map((option) => (
                          <button
                            key={option.value}
                            onClick={() => updateFilter(key, option.value)}
                            className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                              selectedFilters[key] === option.value
                                ? 'bg-orange-100 text-orange-800'
                                : 'hover:bg-gray-100'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span>{option.label}</span>
                              <span className="text-xs text-gray-500">({option.count})</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            ))}
          </div>

          {/* Active Filters Display */}
          {getActiveFiltersCount() > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-gray-600">Active filters:</span>
                {Object.entries(selectedFilters).map(([category, value]) => {
                  if (value === "all") return null;
                  const categoryData = filterCategories[category as keyof typeof filterCategories];
                  const option = categoryData.options.find(opt => opt.value === value);
                  
                  return (
                    <Badge 
                      key={`${category}-${value}`}
                      variant="outline" 
                      className="flex items-center gap-1 pr-1"
                    >
                      {getFilterIcon(category)}
                      <span className="ml-1">{option?.label}</span>
                      <button
                        onClick={() => removeFilter(category)}
                        className="ml-1 hover:bg-gray-200 rounded p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  );
                })}
              </div>
            </div>
          )}

          {/* Expanded Filters */}
          {isExpanded && (
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(filterCategories).map(([key, category]) => (
                  <div key={key}>
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      {getFilterIcon(key)}
                      {category.label}
                    </h4>
                    <div className="space-y-2">
                      {category.options.map((option) => (
                        <label 
                          key={option.value}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name={key}
                            value={option.value}
                            checked={selectedFilters[key] === option.value}
                            onChange={() => updateFilter(key, option.value)}
                            className="focus-ring"
                          />
                          <span className="text-sm text-gray-700">{option.label}</span>
                          <span className="text-xs text-gray-500">({option.count})</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Results Summary */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t">
            <div className="text-sm text-gray-600">
              {getActiveFiltersCount() > 0 ? (
                <>Showing filtered results • <span className="font-medium">89 projects found</span></>
              ) : (
                <>Showing all projects • <span className="font-medium">250 total projects</span></>
              )}
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select className="text-sm border rounded px-2 py-1 focus-ring">
                <option value="newest">Newest First</option>
                <option value="value">Project Value</option>
                <option value="duration">Duration</option>
                <option value="savings">Cost Savings</option>
                <option value="location">Location</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
