import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Tag, 
  TrendingUp, 
  AlertTriangle, 
  DollarSign, 
  Clock, 
  Eye,
  FileText,
  Settings
} from 'lucide-react';
import { mockTrainsets } from './mock-data';
import { motion } from 'motion/react';

interface BrandingContract {
  id: string;
  advertiser: string;
  trainId: string;
  contractValue: number;
  startDate: string;
  endDate: string;
  requiredHours: number;
  currentHours: number;
  complianceStatus: 'compliant' | 'warning' | 'breach';
  campaignType: 'full-wrap' | 'partial-wrap' | 'interior';
}

export const Branding: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const brandingContracts: BrandingContract[] = [
    {
      id: 'BC001',
      advertiser: 'Kerala Tourism',
      trainId: 'KMRL-001',
      contractValue: 250000,
      startDate: '2024-01-01',
      endDate: '2024-06-30',
      requiredHours: 300,
      currentHours: 280,
      complianceStatus: 'warning',
      campaignType: 'full-wrap'
    },
    {
      id: 'BC002',
      advertiser: 'Tech Corp India',
      trainId: 'KMRL-003',
      contractValue: 320000,
      startDate: '2024-01-15',
      endDate: '2024-07-15',
      requiredHours: 300,
      currentHours: 320,
      complianceStatus: 'compliant',
      campaignType: 'full-wrap'
    },
    {
      id: 'BC003',
      advertiser: 'Food Chain Ltd',
      trainId: 'KMRL-005',
      contractValue: 180000,
      startDate: '2024-02-01',
      endDate: '2024-05-01',
      requiredHours: 200,
      currentHours: 150,
      complianceStatus: 'breach',
      campaignType: 'partial-wrap'
    },
    {
      id: 'BC004',
      advertiser: 'Banking Solutions',
      trainId: 'KMRL-007',
      contractValue: 200000,
      startDate: '2024-01-10',
      endDate: '2024-04-10',
      requiredHours: 250,
      currentHours: 245,
      complianceStatus: 'compliant',
      campaignType: 'interior'
    },
    {
      id: 'BC005',
      advertiser: 'E-commerce Giant',
      trainId: 'KMRL-009',
      contractValue: 400000,
      startDate: '2024-02-15',
      endDate: '2024-08-15',
      requiredHours: 350,
      currentHours: 290,
      complianceStatus: 'warning',
      campaignType: 'full-wrap'
    }
  ];

  const getComplianceColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'breach': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getComplianceBadge = (status: string) => {
    switch (status) {
      case 'compliant': return <Badge className="bg-green-100 text-green-800">Compliant</Badge>;
      case 'warning': return <Badge className="bg-yellow-100 text-yellow-800">Warning</Badge>;
      case 'breach': return <Badge className="bg-red-100 text-red-800">Breach</Badge>;
      default: return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return 'bg-green-500';
    if (percentage >= 90) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const totalContracts = brandingContracts.length;
  const compliantContracts = brandingContracts.filter(c => c.complianceStatus === 'compliant').length;
  const totalRevenue = brandingContracts.reduce((sum, contract) => sum + contract.contractValue, 0);
  const avgCompliance = brandingContracts.reduce((sum, contract) => {
    return sum + (contract.currentHours / contract.requiredHours) * 100;
  }, 0) / totalContracts;

  const alerts = [
    {
      id: 1,
      type: 'breach',
      message: 'KMRL-005 (Food Chain Ltd) is 25% below required exposure hours',
      priority: 'high',
      trainId: 'KMRL-005'
    },
    {
      id: 2,
      type: 'warning',
      message: 'KMRL-001 (Kerala Tourism) needs 20 more hours to meet SLA',
      priority: 'medium',
      trainId: 'KMRL-001'
    },
    {
      id: 3,
      type: 'warning',
      message: 'KMRL-009 (E-commerce Giant) approaching minimum threshold',
      priority: 'medium',
      trainId: 'KMRL-009'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0D1B2A] flex items-center gap-3">
            <Tag className="text-[#415A77]" size={32} />
            Branding Commitments
          </h1>
          <p className="text-[#415A77] mt-1">Manage advertiser SLAs and track branding exposure compliance</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Settings size={16} />
            Campaign Settings
          </Button>
          <Button size="sm" className="gap-2 bg-[#415A77] hover:bg-[#1B263B]">
            <FileText size={16} />
            Generate SLA Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-l-4 border-l-[#415A77]">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[#415A77]">Total Contracts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#0D1B2A]">{totalContracts}</div>
              <p className="text-xs text-[#415A77] mt-1">{compliantContracts} compliant</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[#415A77]">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#0D1B2A]">₹{(totalRevenue / 100000).toFixed(1)}L</div>
              <p className="text-xs text-[#415A77] mt-1">Monthly target: ₹5L</p>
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
              <CardTitle className="text-sm font-medium text-[#415A77]">Avg Compliance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#0D1B2A]">{avgCompliance.toFixed(1)}%</div>
              <Progress value={avgCompliance} className="mt-2" />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-l-4 border-l-red-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[#415A77]">Active Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#0D1B2A]">{alerts.length}</div>
              <p className="text-xs text-[#415A77] mt-1">Require attention</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="dashboard">SLA Dashboard</TabsTrigger>
              <TabsTrigger value="exposure">Exposure Tracker</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#0D1B2A]">Advertiser SLA Dashboard</CardTitle>
                  <CardDescription>Real-time tracking of all branding commitments</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Advertiser</TableHead>
                        <TableHead>Train ID</TableHead>
                        <TableHead>Campaign Type</TableHead>
                        <TableHead>Progress</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {brandingContracts.map((contract, index) => {
                        const percentage = (contract.currentHours / contract.requiredHours) * 100;
                        return (
                          <motion.tr
                            key={contract.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <TableCell className="font-medium">{contract.advertiser}</TableCell>
                            <TableCell>{contract.trainId}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="capitalize">
                                {contract.campaignType.replace('-', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                  <span>{contract.currentHours}h</span>
                                  <span>{contract.requiredHours}h</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div 
                                    className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(percentage)}`}
                                    style={{ width: `${Math.min(percentage, 100)}%` }}
                                  ></div>
                                </div>
                                <div className="text-xs text-center">{percentage.toFixed(1)}%</div>
                              </div>
                            </TableCell>
                            <TableCell>₹{(contract.contractValue / 1000).toFixed(0)}K</TableCell>
                            <TableCell>{getComplianceBadge(contract.complianceStatus)}</TableCell>
                          </motion.tr>
                        );
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="exposure" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#0D1B2A]">Wrap Exposure Tracker</CardTitle>
                  <CardDescription>Monitor individual trainset branding exposure</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {brandingContracts.map((contract, index) => (
                      <motion.div
                        key={contract.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 border rounded-lg hover:bg-[#415A77]/5 transition-colors"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-medium text-[#0D1B2A]">{contract.trainId}</h4>
                            <p className="text-sm text-[#415A77]">{contract.advertiser}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-[#0D1B2A]">
                              {contract.currentHours}/{contract.requiredHours} hours
                            </div>
                            <div className={`text-xs ${getComplianceColor(contract.complianceStatus)}`}>
                              {((contract.currentHours / contract.requiredHours) * 100).toFixed(1)}% complete
                            </div>
                          </div>
                        </div>
                        <Progress 
                          value={(contract.currentHours / contract.requiredHours) * 100} 
                          className="h-2"
                        />
                        <div className="flex justify-between text-xs text-[#415A77] mt-2">
                          <span>Start: {contract.startDate}</span>
                          <span>End: {contract.endDate}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#0D1B2A]">Compliance Reports</CardTitle>
                  <CardDescription>Exportable SLA compliance documentation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText size={16} className="text-[#415A77]" />
                        <h4 className="font-medium text-[#0D1B2A]">Monthly SLA Report</h4>
                      </div>
                      <p className="text-sm text-[#415A77] mb-3">
                        Comprehensive compliance report for all active campaigns
                      </p>
                      <Button className="w-full bg-[#415A77] hover:bg-[#1B263B]">
                        Generate Report
                      </Button>
                    </div>
                    
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign size={16} className="text-[#415A77]" />
                        <h4 className="font-medium text-[#0D1B2A]">Revenue Report</h4>
                      </div>
                      <p className="text-sm text-[#415A77] mb-3">
                        Financial summary and billing reconciliation
                      </p>
                      <Button variant="outline" className="w-full">
                        Generate Report
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Alerts Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A] flex items-center gap-2">
                <AlertTriangle size={20} />
                Conflict Alerts
              </CardTitle>
              <CardDescription>Under-exposed campaigns requiring attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {alerts.map((alert) => (
                <Alert key={alert.id} className="border-l-4 border-l-red-500">
                  <AlertDescription className="text-[#0D1B2A]">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs text-[#415A77]">{alert.trainId}</span>
                      <Badge variant={alert.priority === 'high' ? 'destructive' : 'default'} className="text-xs">
                        {alert.priority}
                      </Badge>
                    </div>
                    {alert.message}
                  </AlertDescription>
                </Alert>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A] flex items-center gap-2">
                <TrendingUp size={20} />
                Performance Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#415A77]">This Month</span>
                  <span className="font-bold text-green-600">+12%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#415A77]">Compliance Rate</span>
                  <span className="font-bold text-[#0D1B2A]">89.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#415A77]">Revenue Growth</span>
                  <span className="font-bold text-green-600">+8.5%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A]">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Eye size={16} className="mr-2" />
                View Campaign Details
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Clock size={16} className="mr-2" />
                Schedule Inspection
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText size={16} className="mr-2" />
                Export Compliance Data
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};