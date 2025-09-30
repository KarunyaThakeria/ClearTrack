import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MapPin, Clock, TrendingUp, AlertTriangle, RefreshCw, Settings } from 'lucide-react';
import { mockBayOccupancy, mockTrainsets } from './mock-data';
import { motion } from 'motion/react';

export const DepotHeatmap: React.FC = () => {
  const [selectedDepot, setSelectedDepot] = useState('aluva');
  const [timeRange, setTimeRange] = useState('24h');

  const getBayColor = (occupancyHours: number, isOccupied: boolean) => {
    if (!isOccupied) return 'bg-green-100 border-green-300';
    if (occupancyHours <= 8) return 'bg-yellow-100 border-yellow-300';
    if (occupancyHours <= 16) return 'bg-orange-100 border-orange-300';
    return 'bg-red-100 border-red-300';
  };

  const getBayTextColor = (occupancyHours: number, isOccupied: boolean) => {
    if (!isOccupied) return 'text-green-800';
    if (occupancyHours <= 8) return 'text-yellow-800';
    if (occupancyHours <= 16) return 'text-orange-800';
    return 'text-red-800';
  };

  const congestionZones = [
    { zone: 'Section A', congestionLevel: 'high', baysAffected: 8, avgOccupancy: 18.5 },
    { zone: 'Section B', congestionLevel: 'medium', baysAffected: 5, avgOccupancy: 12.3 },
    { zone: 'Maintenance Area', congestionLevel: 'low', baysAffected: 2, avgOccupancy: 6.8 }
  ];

  const historicalData = [
    { time: '00:00', occupancy: 45 },
    { time: '04:00', occupancy: 32 },
    { time: '08:00', occupancy: 78 },
    { time: '12:00', occupancy: 65 },
    { time: '16:00', occupancy: 82 },
    { time: '20:00', occupancy: 71 }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0D1B2A] flex items-center gap-3">
            <MapPin className="text-[#415A77]" size={32} />
            Depot Heat Maps
          </h1>
          <p className="text-[#415A77] mt-1">Real-time visualization of bay occupancy and depot optimization</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw size={16} />
            Refresh
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Settings size={16} />
            Settings
          </Button>
        </div>
      </div>

      {/* Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#0D1B2A]">Control Panel</CardTitle>
          <CardDescription>Configure heat map display and time range</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-[#0D1B2A] mb-2 block">Depot Location</label>
              <Select value={selectedDepot} onValueChange={setSelectedDepot}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aluva">Aluva Depot</SelectItem>
                  <SelectItem value="petta">Petta Depot</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#0D1B2A] mb-2 block">Time Range</label>
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1h">Last 1 Hour</SelectItem>
                  <SelectItem value="4h">Last 4 Hours</SelectItem>
                  <SelectItem value="24h">Last 24 Hours</SelectItem>
                  <SelectItem value="7d">Last 7 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="w-full bg-[#415A77] hover:bg-[#1B263B]">
                Update View
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Heat Map Visualization */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A]">Real-time Bay Occupancy</CardTitle>
              <CardDescription>
                {selectedDepot === 'aluva' ? 'Aluva' : 'Petta'} Depot - Live status updated every 5 minutes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-3">
                {mockBayOccupancy.map((bay, index) => (
                  <motion.div
                    key={bay.bay}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:scale-105 ${getBayColor(bay.occupancyHours, bay.occupied)}`}
                  >
                    <div className={`text-center ${getBayTextColor(bay.occupancyHours, bay.occupied)}`}>
                      <div className="font-bold text-lg">{bay.bay}</div>
                      <div className="text-xs mt-1">
                        {bay.occupied ? (
                          <>
                            <div>{bay.trainId}</div>
                            <div>{bay.occupancyHours}h</div>
                          </>
                        ) : (
                          <div>Available</div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Legend */}
              <div className="mt-6 flex flex-wrap gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-100 border border-yellow-300 rounded"></div>
                  <span>≤8 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-orange-100 border border-orange-300 rounded"></div>
                  <span>8-16 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-100 border border-red-300 rounded"></div>
                  <span>&gt;16 hours</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Optimized Stabling Geometry */}
          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A]">Optimized Stabling Geometry</CardTitle>
              <CardDescription>AI-recommended layout to minimize shunting movements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-[#415A77]/5 p-4 rounded-lg">
                  <div className="text-sm font-medium text-[#0D1B2A] mb-2">Current Layout Efficiency</div>
                  <div className="flex items-center gap-4">
                    <div className="text-2xl font-bold text-[#415A77]">73%</div>
                    <div className="text-sm text-[#415A77]">12 shunting moves required for next service rotation</div>
                  </div>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <div className="text-sm font-medium text-[#0D1B2A] mb-2">AI Optimized Layout</div>
                  <div className="flex items-center gap-4">
                    <div className="text-2xl font-bold text-green-600">89%</div>
                    <div className="text-sm text-green-700">Only 7 shunting moves required (+33% efficiency)</div>
                  </div>
                </div>
                
                <Button className="w-full bg-[#415A77] hover:bg-[#1B263B]">
                  Apply Optimized Layout
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Sidebar */}
        <div className="space-y-6">
          {/* Congestion Zones */}
          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A] flex items-center gap-2">
                <AlertTriangle size={20} />
                Congestion Zones
              </CardTitle>
              <CardDescription>Areas requiring attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {congestionZones.map((zone, index) => (
                <motion.div
                  key={zone.zone}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 rounded-lg border"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-medium text-[#0D1B2A]">{zone.zone}</div>
                    <Badge 
                      variant={zone.congestionLevel === 'high' ? 'destructive' : 
                               zone.congestionLevel === 'medium' ? 'default' : 'secondary'}
                    >
                      {zone.congestionLevel}
                    </Badge>
                  </div>
                  <div className="text-sm text-[#415A77]">
                    <div>{zone.baysAffected} bays affected</div>
                    <div>Avg: {zone.avgOccupancy}h occupancy</div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          {/* Historical Patterns */}
          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A] flex items-center gap-2">
                <Clock size={20} />
                Historical Patterns
              </CardTitle>
              <CardDescription>Occupancy trends over time</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="today">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="today">Today</TabsTrigger>
                  <TabsTrigger value="week">Week</TabsTrigger>
                </TabsList>
                
                <TabsContent value="today" className="space-y-3 mt-4">
                  {historicalData.map((data, index) => (
                    <div key={data.time} className="flex justify-between items-center">
                      <span className="text-sm text-[#415A77]">{data.time}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-[#415A77] h-2 rounded-full transition-all duration-300"
                            style={{ width: `${data.occupancy}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-[#0D1B2A] w-8">{data.occupancy}%</span>
                      </div>
                    </div>
                  ))}
                </TabsContent>
                
                <TabsContent value="week" className="mt-4">
                  <div className="text-center text-sm text-[#415A77] py-8">
                    Weekly pattern analysis
                    <br />
                    Peak: Mon-Fri 8-10 AM (85% avg)
                    <br />
                    Low: Sat-Sun 2-6 AM (25% avg)
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A]">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start text-left">
                <TrendingUp size={16} className="mr-2" />
                Generate Optimization Report
              </Button>
              <Button variant="outline" className="w-full justify-start text-left">
                <AlertTriangle size={16} className="mr-2" />
                Send Congestion Alert
              </Button>
              <Button variant="outline" className="w-full justify-start text-left">
                <Clock size={16} className="mr-2" />
                Schedule Maintenance Window
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};