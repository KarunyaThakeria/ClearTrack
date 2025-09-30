import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Brain, Filter, CheckCircle, AlertTriangle, Eye, Clock } from 'lucide-react';
import { mockTrainsets } from './mock-data';
import { motion } from 'motion/react';

export const AIPlan: React.FC = () => {
  const [filterDepot, setFilterDepot] = useState('all');
  const [filterRoute, setFilterRoute] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Sort trainsets by AI priority (already included in mock data)
  const sortedTrainsets = [...mockTrainsets].sort((a, b) => a.priority - b.priority);

  // Apply filters
  const filteredTrainsets = sortedTrainsets.filter(train => {
    if (filterDepot !== 'all' && !train.location.toLowerCase().includes(filterDepot.toLowerCase())) return false;
    if (filterRoute !== 'all' && train.route !== filterRoute) return false;
    if (filterStatus !== 'all' && train.status !== filterStatus) return false;
    return true;
  });

  const getStatusBadge = (status: string) => {
    const colors = {
      operational: 'bg-green-100 text-green-800 border-green-300',
      maintenance: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      cleaning: 'bg-blue-100 text-blue-800 border-blue-300',
      inspection: 'bg-orange-100 text-orange-800 border-orange-300'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getHealthIcon = (health: string) => {
    switch (health) {
      case 'excellent': return <CheckCircle className="text-green-500" size={16} />;
      case 'good': return <CheckCircle className="text-blue-500" size={16} />;
      case 'fair': return <AlertTriangle className="text-yellow-500" size={16} />;
      case 'poor': return <AlertTriangle className="text-red-500" size={16} />;
      default: return null;
    }
  };

  const getPriorityColor = (priority: number) => {
    if (priority <= 5) return 'text-green-600 font-bold';
    if (priority <= 15) return 'text-yellow-600 font-bold';
    return 'text-red-600 font-bold';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0D1B2A] flex items-center gap-3">
            <Brain className="text-[#415A77]" size={32} />
            AI Plan Module
          </h1>
          <p className="text-[#415A77] mt-1">AI-generated ranked induction list with optimization recommendations</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Eye size={16} />
            Preview Schedule
          </Button>
          <Button size="sm" className="gap-2 bg-[#415A77] hover:bg-[#1B263B]">
            <CheckCircle size={16} />
            Approve AI Plan
          </Button>
        </div>
      </div>

      {/* AI Insights Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-l-4 border-l-[#415A77] bg-gradient-to-r from-[#415A77]/5 to-transparent">
          <CardHeader>
            <CardTitle className="text-[#0D1B2A] flex items-center gap-2">
              <Brain size={20} />
              AI Optimization Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#415A77]">12%</div>
                <div className="text-sm text-[#0D1B2A]">Efficiency Improvement</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#415A77]">3.2hrs</div>
                <div className="text-sm text-[#0D1B2A]">Reduced Turnaround</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#415A77]">94%</div>
                <div className="text-sm text-[#0D1B2A]">SLA Compliance</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#0D1B2A] flex items-center gap-2">
            <Filter size={20} />
            Filters & Criteria
          </CardTitle>
          <CardDescription>Refine the AI recommendations based on specific requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-[#0D1B2A] mb-2 block">Depot</label>
              <Select value={filterDepot} onValueChange={setFilterDepot}>
                <SelectTrigger>
                  <SelectValue placeholder="Select depot" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Depots</SelectItem>
                  <SelectItem value="aluva">Aluva Depot</SelectItem>
                  <SelectItem value="petta">Petta Depot</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#0D1B2A] mb-2 block">Route</label>
              <Select value={filterRoute} onValueChange={setFilterRoute}>
                <SelectTrigger>
                  <SelectValue placeholder="Select route" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Routes</SelectItem>
                  <SelectItem value="Blue Line">Blue Line</SelectItem>
                  <SelectItem value="Green Line">Green Line</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#0D1B2A] mb-2 block">Status</label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="operational">Operational</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="cleaning">Cleaning</SelectItem>
                  <SelectItem value="inspection">Inspection</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="w-full bg-[#415A77] hover:bg-[#1B263B]">
                Apply Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Ranked List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#0D1B2A]">AI-Generated Ranked Induction List</CardTitle>
          <CardDescription>
            Showing {filteredTrainsets.length} trainsets ranked by AI optimization algorithm
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-[#0D1B2A]">Rank</TableHead>
                  <TableHead className="text-[#0D1B2A]">Train ID</TableHead>
                  <TableHead className="text-[#0D1B2A]">Status</TableHead>
                  <TableHead className="text-[#0D1B2A]">Health</TableHead>
                  <TableHead className="text-[#0D1B2A]">Location</TableHead>
                  <TableHead className="text-[#0D1B2A]">Route</TableHead>
                  <TableHead className="text-[#0D1B2A]">Branding Hours</TableHead>
                  <TableHead className="text-[#0D1B2A]">Job Status</TableHead>
                  <TableHead className="text-[#0D1B2A]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTrainsets.map((train, index) => (
                  <motion.tr
                    key={train.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-[#415A77]/5"
                  >
                    <TableCell>
                      <span className={getPriorityColor(train.priority)}>
                        #{train.priority}
                      </span>
                    </TableCell>
                    <TableCell className="font-medium text-[#0D1B2A]">
                      {train.number}
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusBadge(train.status)}>
                        {train.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getHealthIcon(train.health)}
                        <span className="capitalize">{train.health}</span>
                      </div>
                    </TableCell>
                    <TableCell>{train.location}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{train.route}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        {train.brandingHours}/{train.brandingCommitment}h
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={train.jobCardStatus === 'cleared' ? 'default' : 'destructive'}>
                        {train.jobCardStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm">
                          Adjust
                        </Button>
                        <Button variant="outline" size="sm">
                          Details
                        </Button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-[#415A77]">
          AI recommendations updated every 15 minutes based on real-time data
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            Export Plan
          </Button>
          <Button variant="outline">
            Manual Override
          </Button>
          <Button className="bg-[#415A77] hover:bg-[#1B263B]">
            Implement AI Plan
          </Button>
        </div>
      </div>
    </div>
  );
};