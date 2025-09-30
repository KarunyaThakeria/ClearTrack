import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { 
  FileText, 
  Download, 
  Mail, 
  TrendingUp, 
  Clock, 
  Target,
  CalendarIcon,
  Filter,
  BarChart3
} from 'lucide-react';
import { mockTrainsets, mockMetrics } from './mock-data';
import { motion } from 'motion/react';
import { format } from './date-utils';

export const Reports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('daily-induction');
  const [dateRange, setDateRange] = useState('last-7-days');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [showCalendar, setShowCalendar] = useState(false);

  const reportTypes = [
    { id: 'daily-induction', name: 'Daily Induction Logs', icon: Clock },
    { id: 'sla-compliance', name: 'Revenue Reports', icon: Target },
    { id: 'mileage-balancing', name: 'Mileage Balancing Reports', icon: TrendingUp },
    { id: 'branding-exposure', name: 'Branding Exposure Reports', icon: BarChart3 }
  ];

  const inductionLogs = [
    {
      date: '2024-01-23',
      trainId: 'KMRL-001',
      inductionTime: '05:30',
      depot: 'Aluva',
      route: 'Blue Line',
      status: 'On Time',
      mileage: 45000
    },
    {
      date: '2024-01-23',
      trainId: 'KMRL-003',
      inductionTime: '06:15',
      depot: 'Aluva',
      route: 'Blue Line',
      status: 'Delayed',
      mileage: 38000
    },
    {
      date: '2024-01-23',
      trainId: 'KMRL-002',
      inductionTime: '07:00',
      depot: 'Petta',
      route: 'Blue Line',
      status: 'On Time',
      mileage: 42000
    }
  ];

  const slaData = [
    {
      advertiser: 'Kerala Tourism',
      trainId: 'KMRL-001',
      contractedHours: 300,
      actualHours: 280,
      compliance: 93.3,
      revenue: '₹2,50,000'
    },
    {
      advertiser: 'Tech Corp',
      trainId: 'KMRL-003',
      contractedHours: 300,
      actualHours: 320,
      compliance: 106.7,
      revenue: '₹3,20,000'
    },
    {
      advertiser: 'Food Chain',
      trainId: 'KMRL-005',
      contractedHours: 300,
      actualHours: 250,
      compliance: 83.3,
      revenue: '₹2,00,000'
    }
  ];

  const mileageData = mockTrainsets.slice(0, 10).map(train => ({
    trainId: train.number,
    currentMileage: train.mileage,
    targetMileage: 45000,
    variance: train.mileage - 45000,
    efficiency: ((train.mileage / 45000) * 100).toFixed(1)
  }));

  const getStatusBadge = (status: string) => {
    return status === 'On Time' 
      ? <Badge className="bg-green-100 text-green-800">On Time</Badge>
      : <Badge className="bg-red-100 text-red-800">Delayed</Badge>;
  };

  const getComplianceBadge = (compliance: number) => {
    if (compliance >= 100) return <Badge className="bg-green-100 text-green-800">Compliant</Badge>;
    if (compliance >= 90) return <Badge className="bg-yellow-100 text-yellow-800">Warning</Badge>;
    return <Badge className="bg-red-100 text-red-800">Non-Compliant</Badge>;
  };

  const renderReportContent = () => {
    switch (selectedReport) {
      case 'daily-induction':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-[#0D1B2A]">Daily Induction Logs</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Filter size={16} />
                  Filter
                </Button>
              </div>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Train ID</TableHead>
                  <TableHead>Induction Time</TableHead>
                  <TableHead>Depot</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Mileage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inductionLogs.map((log, index) => (
                  <TableRow key={index}>
                    <TableCell>{log.date}</TableCell>
                    <TableCell className="font-medium">{log.trainId}</TableCell>
                    <TableCell>{log.inductionTime}</TableCell>
                    <TableCell>{log.depot}</TableCell>
                    <TableCell>{log.route}</TableCell>
                    <TableCell>{getStatusBadge(log.status)}</TableCell>
                    <TableCell>{log.mileage.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        );

      case 'sla-compliance':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-[#0D1B2A]">Revenue Report</h3>
              <div className="text-sm text-[#415A77]">
                Overall Compliance: <span className="font-bold text-[#0D1B2A]">{mockMetrics.slaCompliance}%</span>
              </div>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Advertiser</TableHead>
                  <TableHead>Train ID</TableHead>
                  <TableHead>Contracted Hours</TableHead>
                  <TableHead>Actual Hours</TableHead>
                  <TableHead>Compliance %</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {slaData.map((sla, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{sla.advertiser}</TableCell>
                    <TableCell>{sla.trainId}</TableCell>
                    <TableCell>{sla.contractedHours}h</TableCell>
                    <TableCell>{sla.actualHours}h</TableCell>
                    <TableCell className="font-bold">{sla.compliance}%</TableCell>
                    <TableCell>{sla.revenue}</TableCell>
                    <TableCell>{getComplianceBadge(sla.compliance)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        );

      case 'mileage-balancing':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-[#0D1B2A]">Mileage Balancing Reports</h3>
              <div className="text-sm text-[#415A77]">
                Target: <span className="font-bold text-[#0D1B2A]">45,000 km per train</span>
              </div>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Train ID</TableHead>
                  <TableHead>Current Mileage</TableHead>
                  <TableHead>Target Mileage</TableHead>
                  <TableHead>Variance</TableHead>
                  <TableHead>Efficiency %</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mileageData.map((data, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{data.trainId}</TableCell>
                    <TableCell>{data.currentMileage.toLocaleString()}</TableCell>
                    <TableCell>{data.targetMileage.toLocaleString()}</TableCell>
                    <TableCell className={data.variance >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {data.variance >= 0 ? '+' : ''}{data.variance.toLocaleString()}
                    </TableCell>
                    <TableCell>{data.efficiency}%</TableCell>
                    <TableCell>
                      <Badge variant={Math.abs(data.variance) <= 2000 ? 'default' : 'destructive'}>
                        {Math.abs(data.variance) <= 2000 ? 'Balanced' : 'Needs Attention'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        );

      case 'branding-exposure':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-[#0D1B2A]">Branding Exposure Reports</h3>
              <div className="text-sm text-[#415A77]">
                Total Revenue: <span className="font-bold text-[#0D1B2A]">₹7,70,000</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-[#415A77]">18</div>
                  <div className="text-sm text-[#0D1B2A]">Active Campaigns</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600">94.2%</div>
                  <div className="text-sm text-[#0D1B2A]">Avg Compliance</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-[#415A77]">6,240h</div>
                  <div className="text-sm text-[#0D1B2A]">Total Exposure</div>
                </CardContent>
              </Card>
            </div>
            <div className="text-center text-[#415A77] py-8">
              Detailed branding exposure analytics with revenue tracking and campaign performance metrics.
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0D1B2A] flex items-center gap-3">
            <FileText className="text-[#415A77]" size={32} />
            Reports Module
          </h1>
          <p className="text-[#415A77] mt-1">Comprehensive reporting and analytics for KMRL operations</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Mail size={16} />
            Schedule Email
          </Button>
          <Button size="sm" className="gap-2 bg-[#415A77] hover:bg-[#1B263B]">
            <Download size={16} />
            Export All
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Report Types Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A]">Report Types</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {reportTypes.map((report) => {
                const Icon = report.icon;
                return (
                  <motion.div
                    key={report.id}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      variant={selectedReport === report.id ? "default" : "outline"}
                      className={`w-full justify-start gap-3 h-12 text-left transition-all duration-200 ${
                        selectedReport === report.id 
                          ? 'bg-[#415A77] text-white hover:bg-[#415A77]/90' 
                          : 'hover:bg-[#415A77]/5'
                      }`}
                      onClick={() => setSelectedReport(report.id)}
                    >
                      <Icon size={16} />
                      <span className="text-sm">{report.name}</span>
                    </Button>
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>

          {/* Date Range Selector */}
          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A]">Date Range</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="last-7-days">Last 7 Days</SelectItem>
                  <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="relative">
                <Button 
                  variant="outline" 
                  className="w-full justify-start gap-2"
                  onClick={() => setShowCalendar(!showCalendar)}
                >
                  <CalendarIcon size={16} />
                  {format(selectedDate, 'PPP')}
                </Button>
                {showCalendar && (
                  <div className="absolute top-full left-0 z-50 mt-1 p-0 bg-white border rounded-md shadow-lg">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={(date) => {
                        if (date) setSelectedDate(date);
                        setShowCalendar(false);
                      }}
                      initialFocus
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Export Options */}
          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A]">Export Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Download size={16} />
                PDF Report
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <Download size={16} />
                CSV Data
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <Mail size={16} />
                Email Report
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Report Content */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-[#0D1B2A]">
                    {reportTypes.find(r => r.id === selectedReport)?.name}
                  </CardTitle>
                  <CardDescription>
                    Generated on {format(new Date(), 'PPP')} • ClearTrack v2.0
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download size={16} className="mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm">
                    <Mail size={16} className="mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {renderReportContent()}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Summary Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#0D1B2A]">Summary Statistics</CardTitle>
          <CardDescription>Key performance indicators across all reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-[#415A77]/5 rounded-lg">
              <div className="text-2xl font-bold text-[#415A77]">{mockMetrics.punctuality}%</div>
              <div className="text-sm text-[#0D1B2A]">Average Punctuality</div>
            </div>
            <div className="text-center p-4 bg-[#415A77]/5 rounded-lg">
              <div className="text-2xl font-bold text-[#415A77]">{mockMetrics.operationalTrainsets}</div>
              <div className="text-sm text-[#0D1B2A]">Operational Trains</div>
            </div>
            <div className="text-center p-4 bg-[#415A77]/5 rounded-lg">
              <div className="text-2xl font-bold text-[#415A77]">{mockMetrics.slaCompliance}%</div>
              <div className="text-sm text-[#0D1B2A]">SLA Compliance</div>
            </div>
            <div className="text-center p-4 bg-[#415A77]/5 rounded-lg">
              <div className="text-2xl font-bold text-[#415A77]">₹7.7L</div>
              <div className="text-sm text-[#0D1B2A]">Monthly Revenue</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};