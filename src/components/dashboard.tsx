import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { Bell, AlertTriangle, CheckCircle, Clock, Wrench, RefreshCw, Navigation } from 'lucide-react';
import { mockTrainsets, mockAlerts, mockMetrics } from './mock-data';
import { motion } from 'motion/react';

export const Dashboard: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'bg-green-500';
      case 'maintenance': return 'bg-yellow-500';
      case 'cleaning': return 'bg-blue-500';
      case 'inspection': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'excellent': return 'text-green-600';
      case 'good': return 'text-blue-600';
      case 'fair': return 'text-yellow-600';
      case 'poor': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <AlertTriangle className="text-red-500" size={16} />;
      case 'medium': return <Clock className="text-yellow-500" size={16} />;
      case 'low': return <CheckCircle className="text-blue-500" size={16} />;
      default: return <Bell className="text-gray-500" size={16} />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0D1B2A]">Fleet Dashboard</h1>
          <p className="text-[#415A77] mt-1">Real-time overview of KMRL fleet operations</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw size={16} />
            Refresh
          </Button>
          <Button size="sm" className="gap-2 bg-[#415A77] hover:bg-[#1B263B]">
            <Navigation size={16} />
            Quick Actions
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[#415A77]">Punctuality</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#0D1B2A]">{mockMetrics.punctuality}%</div>
              <Progress value={mockMetrics.punctuality} className="mt-2" />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[#415A77]">Bay Occupancy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#0D1B2A]">{mockMetrics.bayOccupancy}%</div>
              <Progress value={mockMetrics.bayOccupancy} className="mt-2" />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[#415A77]">SLA Compliance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#0D1B2A]">{mockMetrics.slaCompliance}%</div>
              <Progress value={mockMetrics.slaCompliance} className="mt-2" />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[#415A77]">Operational Trains</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#0D1B2A]">
                {mockMetrics.operationalTrainsets}/{mockMetrics.totalTrainsets}
              </div>
              <p className="text-sm text-[#415A77] mt-1">Available for service</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Alerts and Fleet Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Real-time Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0D1B2A]">
              <Bell size={20} />
              Real-time Alerts
            </CardTitle>
            <CardDescription>Active notifications requiring attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockAlerts.map((alert) => (
              <Alert key={alert.id} className="border-l-4 border-l-red-500">
                <div className="flex items-start gap-3">
                  {getSeverityIcon(alert.severity)}
                  <div className="flex-1">
                    <AlertDescription className="text-[#0D1B2A]">
                      {alert.message}
                    </AlertDescription>
                    <p className="text-xs text-[#415A77] mt-1">{alert.timestamp}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {alert.type}
                  </Badge>
                </div>
              </Alert>
            ))}
          </CardContent>
        </Card>

        {/* Fleet Health Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0D1B2A]">
              <Wrench size={20} />
              Fleet Health Status
            </CardTitle>
            <CardDescription>Color-coded overview of all 25 trainsets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 gap-2">
              {mockTrainsets.map((train) => (
                <motion.div
                  key={train.id}
                  className="relative group cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white text-xs font-bold ${getStatusColor(train.status)}`}>
                    {train.number.split('-')[1]}
                  </div>
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                    <div>{train.number}</div>
                    <div className="capitalize">{train.status}</div>
                    <div className={getHealthColor(train.health)}>Health: {train.health}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span>Operational</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                <span>Maintenance</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span>Cleaning</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-orange-500 rounded"></div>
                <span>Inspection</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#0D1B2A]">Quick Actions</CardTitle>
          <CardDescription>Common operations for fleet management</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-16 flex-col gap-2 border-[#415A77] hover:bg-[#415A77] hover:text-white">
              <RefreshCw size={20} />
              Reschedule Maintenance
            </Button>
            <Button variant="outline" className="h-16 flex-col gap-2 border-[#415A77] hover:bg-[#415A77] hover:text-white">
              <Navigation size={20} />
              Reroute Service
            </Button>
            <Button variant="outline" className="h-16 flex-col gap-2 border-[#415A77] hover:bg-[#415A77] hover:text-white">
              <Bell size={20} />
              Send Alert
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};