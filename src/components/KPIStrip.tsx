"use client";

import React from 'react';
import { kpiData } from '@/lib/fixtures';

export default function KPIStrip() {
  return (
    <section className="bg-white border-y border-gray-200">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {kpiData.map((kpi, index) => (
            <div key={index} className="text-center">
              <div className="flex flex-col items-center space-y-2">
                <div className="text-2xl lg:text-3xl" aria-hidden="true">
                  {kpi.icon}
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-primary">
                  {kpi.value}
                </div>
                <div className="text-sm lg:text-base font-medium text-gray-600 leading-tight">
                  {kpi.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
