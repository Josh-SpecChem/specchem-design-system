"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { SearchButton } from '@/components/SiteSearch';
import { useSearch } from '@/contexts/SearchContext';
import { Search, Zap, BookOpen, Package, FileText } from 'lucide-react';

interface QuickSearchProps {
  className?: string;
  showPopularSearches?: boolean;
}

export default function QuickSearch({ className = "", showPopularSearches = true }: QuickSearchProps) {
  const { openSearch } = useSearch();

  const quickActions = [
    { label: 'Products', icon: Package, description: 'Browse our product catalog' },
    { label: 'Documents', icon: FileText, description: 'Find SDS, TDS, and technical docs' },
    { label: 'Resources', icon: BookOpen, description: 'Access guides and case studies' },
  ];

  const popularSearches = [
    'concrete repair',
    'protective coatings',
    'safety data sheets',
    'technical support'
  ];

  return (
    <Card className={`${className} hover:shadow-lg transition-all duration-200`}>
      <CardContent className="p-6">
        <div className="space-y-6">
          {/* Main Search */}
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Search SpecChem
            </h3>
            <p className="text-gray-600 mb-4">
              Find products, documents, resources, and more
            </p>
            <SearchButton onClick={openSearch} />
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={openSearch}
                  className="p-3 text-center hover:bg-gray-50 rounded-lg transition-colors group"
                >
                  <div className="w-8 h-8 bg-gray-100 group-hover:bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2 transition-colors">
                    <Icon className="w-4 h-4 text-gray-600 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <p className="text-xs font-medium text-gray-900 mb-1">{action.label}</p>
                  <p className="text-xs text-gray-500">{action.description}</p>
                </button>
              );
            })}
          </div>

          {/* Popular Searches */}
          {showPopularSearches && (
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-orange-500" />
                Popular Searches
              </h4>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={openSearch}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-blue-100 rounded-full text-xs text-gray-700 hover:text-blue-800 transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
