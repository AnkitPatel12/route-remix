// frontend/src/app/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Upload, MapPin, Route, TrendingUp, Clock, Mountain } from 'lucide-react';

interface RoutePoint {
  lat: number;
  lng: number;
  type: 'start' | 'decision' | 'end';
  note?: string;
}

interface RouteData {
  id: number;
  name: string;
  distance: string;
  frequency: number;
  avgPace: string;
  elevation: string;
  lastRun: string;
  points: RoutePoint[];
}

interface Variation {
  id: number;
  name: string;
  description: string;
  distanceChange: string;
  elevationChange: string;
  novelty: 'High' | 'Medium' | 'Low';
  difficulty: 'Easy' | 'Same' | 'Harder';
  features: string[];
}

export default function HomePage() {
  const [gpxData, setGpxData] = useState<{ fileName: string; processed: boolean } | null>(null);
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<RouteData | null>(null);
  const [variations, setVariations] = useState<Variation[]>([]);
  const [loading, setLoading] = useState(false);

  // Mock data for demonstration
  const mockRoutes: RouteData[] = [
    {
      id: 1,
      name: "Morning Loop",
      distance: "3.2 miles",
      frequency: 12,
      avgPace: "8:30/mile",
      elevation: "120 ft",
      lastRun: "2025-07-28",
      points: [
        { lat: 31.9974, lng: -102.0779, type: "start" },
        { lat: 31.9984, lng: -102.0759, type: "decision", note: "Oak St intersection" },
        { lat: 31.9994, lng: -102.0739, type: "decision", note: "Park entrance" },
        { lat: 32.0004, lng: -102.0719, type: "decision", note: "Hill climb option" },
        { lat: 31.9974, lng: -102.0779, type: "end" }
      ]
    },
    {
      id: 2, 
      name: "Evening 5K",
      distance: "3.1 miles",
      frequency: 8,
      avgPace: "8:45/mile", 
      elevation: "85 ft",
      lastRun: "2025-07-30",
      points: [
        { lat: 31.9964, lng: -102.0789, type: "start" },
        { lat: 31.9954, lng: -102.0769, type: "decision", note: "Residential shortcut" },
        { lat: 31.9944, lng: -102.0749, type: "decision", note: "Trail vs sidewalk" },
        { lat: 31.9964, lng: -102.0789, type: "end" }
      ]
    }
  ];

  const mockVariations: Variation[] = [
    {
      id: 1,
      name: "Shaded Park Extension",
      description: "At Oak St, turn right instead of left for 0.3 miles through Centennial Park",
      distanceChange: "+0.2 miles",
      elevationChange: "+15 ft",
      novelty: "High",
      difficulty: "Same",
      features: ["More shade", "Less traffic", "Softer surface"]
    },
    {
      id: 2,
      name: "Hill Challenge Variant", 
      description: "Take the hill climb at mile 2 instead of the flat route",
      distanceChange: "-0.1 miles",
      elevationChange: "+45 ft",
      novelty: "Medium",
      difficulty: "Harder",
      features: ["Better views", "Strength training", "Less crowded"]
    },
    {
      id: 3,
      name: "Neighborhood Discovery",
      description: "Explore the residential area past the park entrance",
      distanceChange: "+0.4 miles", 
      elevationChange: "-5 ft",
      novelty: "High",
      difficulty: "Easy",
      features: ["New scenery", "Quiet streets", "Tree-lined"]
    }
  ];

  useEffect(() => {
    // Simulate loading routes
    setRoutes(mockRoutes);
  }, []);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setLoading(true);
      // Simulate processing GPX file
      setTimeout(() => {
        setGpxData({ fileName: file.name, processed: true });
        setLoading(false);
      }, 2000);
    }
  };

  const analyzeRoute = (route: RouteData) => {
    setSelectedRoute(route);
    setLoading(true);
    // Simulate analysis
    setTimeout(() => {
      setVariations(mockVariations);
      setLoading(false);
    }, 1500);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100';
      case 'Same': return 'text-blue-600 bg-blue-100';
      case 'Harder': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getNoveltyColor = (novelty: string) => {
    switch(novelty) {
      case 'High': return 'text-purple-600 bg-purple-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Low': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            <Route className="text-blue-600" />
            Route Remix
          </h1>
          <p className="text-gray-600 mb-6">
            Analyze your running routes and discover new variations to spice up your runs
          </p>

          {/* File Upload Section */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6">
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <div className="mb-4">
              <label htmlFor="file-upload" className="cursor-pointer">
                <span className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Upload GPX Files
                </span>
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  accept=".gpx"
                  multiple
                  onChange={handleFileUpload}
                />
              </label>
            </div>
            <p className="text-sm text-gray-500">
              Upload your Strava, Garmin, or other GPX running data
            </p>
            {gpxData && (
              <div className="mt-4 p-3 bg-green-100 rounded-lg">
                <p className="text-green-800">✓ Processed: {gpxData.fileName}</p>
              </div>
            )}
          </div>
        </div>

        {/* Routes Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <MapPin className="text-green-600" />
              Your Regular Routes
            </h2>
            
            {routes.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                Upload GPX files to see your routes
              </p>
            ) : (
              <div className="space-y-4">
                {routes.map((route) => (
                  <div 
                    key={route.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      selectedRoute?.id === route.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => analyzeRoute(route)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-800">{route.name}</h3>
                      <span className="text-sm text-gray-500">Run {route.frequency}x</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Route className="h-4 w-4" />
                        {route.distance}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {route.avgPace}
                      </div>
                      <div className="flex items-center gap-1">
                        <Mountain className="h-4 w-4" />
                        {route.elevation}
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-4 w-4" />
                        Last: {route.lastRun}
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <div className="text-xs text-gray-500 mb-1">Decision Points:</div>
                      <div className="flex flex-wrap gap-1">
                        {route.points.filter(p => p.type === 'decision').map((point, idx) => (
                          <span key={idx} className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                            {point.note}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Route Variations */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Route className="text-purple-600" />
              Suggested Variations
            </h2>
            
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
                <p className="text-gray-500">Analyzing route variations...</p>
              </div>
            ) : !selectedRoute ? (
              <p className="text-gray-500 text-center py-8">
                Select a route to see variations
              </p>
            ) : variations.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No variations found for this route
              </p>
            ) : (
              <div className="space-y-4">
                {variations.map((variation) => (
                  <div key={variation.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-800">{variation.name}</h3>
                      <div className="flex gap-2">
                        <span className={`text-xs px-2 py-1 rounded ${getNoveltyColor(variation.novelty)}`}>
                          {variation.novelty} Novelty
                        </span>
                        <span className={`text-xs px-2 py-1 rounded ${getDifficultyColor(variation.difficulty)}`}>
                          {variation.difficulty}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3">{variation.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                      <div>Distance: <span className="font-medium">{variation.distanceChange}</span></div>
                      <div>Elevation: <span className="font-medium">{variation.elevationChange}</span></div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {variation.features.map((feature, idx) => (
                        <span key={idx} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          {feature}
                        </span>
                      ))}
                    </div>
                    
                    <button className="mt-3 w-full bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 transition-colors">
                      Try This Route
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Route Diversity Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">2</div>
              <div className="text-sm text-gray-600">Regular Routes</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">6</div>
              <div className="text-sm text-gray-600">Variations Found</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">75%</div>
              <div className="text-sm text-gray-600">Route Staleness</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">0</div>
              <div className="text-sm text-gray-600">New Routes Tried</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}