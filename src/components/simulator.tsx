import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { FlaskConical, TrendingUp, TrendingDown, RotateCcw, Play, Save, Train, Sparkles, Clock, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { kmrlTrainData, KMRLTrain } from './kmrl-dataset';

interface ScenarioResult {
  punctuality: number;
  cost: number;
  slaCompliance: number;
  shuntingMoves: number;
}

interface ScheduledTrain {
  train: KMRLTrain;
  timeSlot: string;
  assigned: boolean;
}

interface CleaningSchedule {
  trainId: string;
  status: 'scheduled' | 'in-progress' | 'complete' | 'pending';
  startTime?: string;
  estimatedCompletion?: string;
  bay?: string;
}

const ItemTypes = {
  TRAIN: 'train'
};

// Draggable Train Component
const DraggableTrain: React.FC<{ train: KMRLTrain; isAssigned: boolean }> = ({ train, isAssigned }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.TRAIN,
    item: { train },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Complete': return 'bg-green-500';
      case 'In Progress': return 'bg-blue-500';
      case 'Scheduled': return 'bg-yellow-500';
      case 'Pending': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityColor = (score: number) => {
    if (score >= 90) return 'border-green-500';
    if (score >= 80) return 'border-yellow-500';
    return 'border-red-500';
  };

  return (
    <motion.div
      ref={drag}
      className={`${isDragging ? 'opacity-50' : 'opacity-100'} cursor-move`}
      whileHover={{ scale: 1.02 }}
      whileDrag={{ scale: 1.05 }}
    >
      <Card className={`border-2 ${getPriorityColor(train.priorityScore)} transition-all duration-200 hover:shadow-md`}>
        <CardContent className="p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Train size={16} className="text-[#415A77]" />
              <span className="font-medium text-[#0D1B2A]">{train.trainId}</span>
            </div>
            <Badge className={`text-xs ${getStatusColor(train.cleaningStatus)} text-white`}>
              {train.cleaningStatus}
            </Badge>
          </div>
          <div className="space-y-1 text-xs text-[#415A77]">
            <div>Route: {train.route}</div>
            <div>Depot: {train.depot}</div>
            <div>Priority: {train.priorityScore}</div>
            <div className="flex items-center gap-1">
              <Sparkles size={12} />
              Mileage: {train.mileageKm.toLocaleString()}km
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Droppable Time Slot Component
const DroppableTimeSlot: React.FC<{ 
  timeSlot: string; 
  assignedTrain?: KMRLTrain; 
  onDrop: (train: KMRLTrain, timeSlot: string) => void;
  onRemove: (timeSlot: string) => void;
}> = ({ timeSlot, assignedTrain, onDrop, onRemove }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.TRAIN,
    drop: (item: { train: KMRLTrain }) => onDrop(item.train, timeSlot),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <motion.div
      ref={drop}
      className={`border-2 border-dashed rounded-lg p-3 min-h-[100px] transition-all duration-200 ${
        isOver 
          ? 'border-[#415A77] bg-[#415A77]/10' 
          : assignedTrain 
            ? 'border-green-500 bg-green-50' 
            : 'border-[#415A77]/30 hover:border-[#415A77] hover:bg-[#415A77]/5'
      }`}
      whileHover={{ scale: assignedTrain ? 1 : 1.02 }}
    >
      <div className="text-xs font-medium text-[#415A77] mb-2">{timeSlot}</div>
      {assignedTrain ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-medium text-[#0D1B2A]">{assignedTrain.trainId}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRemove(timeSlot)}
              className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
            >
              ×
            </Button>
          </div>
          <div className="text-xs text-[#415A77]">
            {assignedTrain.route} • {assignedTrain.depot}
          </div>
          <Badge className="text-xs" variant={assignedTrain.cleaningStatus === 'Complete' ? 'default' : 'secondary'}>
            {assignedTrain.cleaningStatus}
          </Badge>
        </div>
      ) : (
        <div className="text-xs text-[#415A77]/60 text-center">
          Drop train here
        </div>
      )}
    </motion.div>
  );
};

export const Simulator: React.FC = () => {
  const [activeScenario, setActiveScenario] = useState('current');
  const [selectedTrain, setSelectedTrain] = useState<string>('');
  const [targetSlot, setTargetSlot] = useState<string>('');
  const [schedule, setSchedule] = useState<{ [timeSlot: string]: KMRLTrain }>({});
  const [cleaningSchedules, setCleaningSchedules] = useState<CleaningSchedule[]>(
    kmrlTrainData.map(train => ({
      trainId: train.trainId,
      status: train.cleaningStatus.toLowerCase().replace(' ', '-') as any,
      startTime: train.cleaningStatus === 'In Progress' ? '09:00' : undefined,
      estimatedCompletion: train.cleaningStatus === 'In Progress' ? '11:30' : undefined,
      bay: train.stablingPositions.includes('Bay') ? train.stablingPositions.split('→')[0].trim() : undefined
    }))
  );
  //change here R@Nd
  const currentResults: ScenarioResult = {
    punctuality: "",
    cost: 100000,
    slaCompliance: 87.3,
    shuntingMoves: 12
  };

  const simulatedResults: ScenarioResult = {
  punctuality: "1. T101 is likely to break down.",
  cost: " 2. T104 has missing fitness certificate.",
  slaCompliance: "T102 may miss SLA",
  shuntingMoves: 8,
  };


  const timeSlots = [
    '05:00-06:00', '06:00-07:00', '07:00-08:00', '08:00-09:00',
    '09:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-13:00',
    '13:00-14:00', '14:00-15:00', '15:00-16:00', '16:00-17:00'
  ];

  const handleTrainDrop = useCallback((train: KMRLTrain, timeSlot: string) => {
    setSchedule(prev => ({ ...prev, [timeSlot]: train }));
  }, []);

  const handleTrainRemove = useCallback((timeSlot: string) => {
    setSchedule(prev => {
      const newSchedule = { ...prev };
      delete newSchedule[timeSlot];
      return newSchedule;
    });
  }, []);

  const updateCleaningStatus = (trainId: string, newStatus: CleaningSchedule['status']) => {
    setCleaningSchedules(prev => 
      prev.map(schedule => 
        schedule.trainId === trainId 
          ? { 
              ...schedule, 
              status: newStatus,
              startTime: newStatus === 'in-progress' ? new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) : schedule.startTime,
              estimatedCompletion: newStatus === 'in-progress' ? 
                new Date(Date.now() + 2.5 * 60 * 60 * 1000).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) : 
                schedule.estimatedCompletion
            }
          : schedule
      )
    );
  };

  const getUnassignedTrains = () => {
    const assignedTrainIds = Object.values(schedule).map(train => train.trainId);
    return kmrlTrainData.filter(train => !assignedTrainIds.includes(train.trainId));
  };

  const getCleaningStats = () => {
    const stats = cleaningSchedules.reduce((acc, schedule) => {
      acc[schedule.status] = (acc[schedule.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return stats;
  };

  const getImpactColor = (current: number, simulated: number, reverse = false) => {
    const isImprovement = reverse ? simulated < current : simulated > current;
    return isImprovement ? 'text-green-600' : 'text-red-600';
  };

  const getImpactIcon = (current: number, simulated: number, reverse = false) => {
    const isImprovement = reverse ? simulated < current : simulated > current;
    return isImprovement ? <TrendingUp size={16} /> : <TrendingDown size={16} />;
  };

  const cleaningStats = getCleaningStats();

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-[#0D1B2A] flex items-center gap-3">
              <FlaskConical className="text-[#415A77]" size={32} />
              Simulator Module
            </h1>
            <p className="text-[#415A77] mt-1">Test what-if scenarios with drag-and-drop scheduling and cleaning management</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2"
              onClick={() => {
                setSchedule({});
                setCleaningSchedules(kmrlTrainData.map(train => ({
                  trainId: train.trainId,
                  status: train.cleaningStatus.toLowerCase().replace(' ', '-') as any,
                })));
              }}
            >
              <RotateCcw size={16} />
              Reset
            </Button>
            <Button size="sm" className="gap-2 bg-[#415A77] hover:bg-[#1B263B]">
              <Save size={16} />
              Save Scenario
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Unassigned Trains Pool */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-[#0D1B2A] flex items-center gap-2">
                  <Train size={20} />
                  Available Trains
                </CardTitle>
                <CardDescription>Drag trains to schedule slots ({getUnassignedTrains().length} available)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 max-h-[600px] overflow-y-auto">
                {getUnassignedTrains().map((train) => (
                  <DraggableTrain key={train.trainId} train={train} isAssigned={false} />
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Schedule Grid */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-[#0D1B2A]">Interactive Schedule Grid</CardTitle>
                <CardDescription>Drop trains into time slots to build your schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  {timeSlots.map((slot) => (
                    <DroppableTimeSlot
                      key={slot}
                      timeSlot={slot}
                      assignedTrain={schedule[slot]}
                      onDrop={handleTrainDrop}
                      onRemove={handleTrainRemove}
                    />
                  ))}
                </div>
                <div className="mt-4 p-4 bg-[#415A77]/10 rounded-lg">
                  <div className="text-sm text-[#415A77] font-medium mb-2">Schedule Summary</div>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>Assigned Trains: {Object.keys(schedule).length}</div>
                    <div>Available: {getUnassignedTrains().length}</div>
                    <div>Peak Coverage: {Object.keys(schedule).filter(slot => 
                      ['07:00-08:00', '08:00-09:00', '17:00-18:00', '18:00-19:00'].includes(slot)
                    ).length}/4</div>
                    <div>Off-peak: {Object.keys(schedule).filter(slot => 
                      !['07:00-08:00', '08:00-09:00', '17:00-18:00', '18:00-19:00'].includes(slot)
                    ).length}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cleaning Management */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[#0D1B2A] flex items-center gap-2">
                  <Sparkles size={20} />
                  Cleaning Management
                </CardTitle>
                <CardDescription>Monitor and manage train cleaning schedules</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Cleaning Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{cleaningStats.complete || 0}</div>
                    <div className="text-xs text-green-700">Complete</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{cleaningStats['in-progress'] || 0}</div>
                    <div className="text-xs text-blue-700">In Progress</div>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">{cleaningStats.scheduled || 0}</div>
                    <div className="text-xs text-yellow-700">Scheduled</div>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">{cleaningStats.pending || 0}</div>
                    <div className="text-xs text-red-700">Pending</div>
                  </div>
                </div>

                {/* Cleaning Schedule List */}
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {cleaningSchedules.filter(cs => cs.status !== 'complete').map((cleaningSchedule) => {
                    const train = kmrlTrainData.find(t => t.trainId === cleaningSchedule.trainId);
                    return (
                      <div key={cleaningSchedule.trainId} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div>
                            <div className="font-medium text-[#0D1B2A]">{cleaningSchedule.trainId}</div>
                            <div className="text-xs text-[#415A77]">{train?.depot} • {cleaningSchedule.bay}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {cleaningSchedule.status === 'in-progress' && (
                            <div className="text-xs text-[#415A77]">
                              <Clock size={12} className="inline mr-1" />
                              Est: {cleaningSchedule.estimatedCompletion}
                            </div>
                          )}
                          <Select
                            value={cleaningSchedule.status}
                            onValueChange={(value) => updateCleaningStatus(cleaningSchedule.trainId, value as any)}
                          >
                            <SelectTrigger className="w-32 h-8">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="scheduled">Scheduled</SelectItem>
                              <SelectItem value="in-progress">In Progress</SelectItem>
                              <SelectItem value="complete">Complete</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Impact Analysis & Controls */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-[#0D1B2A]">Impact Analysis</CardTitle>
                <CardDescription></CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeScenario} onValueChange={setActiveScenario}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="current">Current</TabsTrigger>
                    <TabsTrigger value="simulated">Simulated</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="current" className="space-y-4 mt-4">
                    
                    <div className="space-y-3">
                      
                      
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="simulated" className="space-y-4 mt-4">
                    <div className="flex justify-between items-center">
  <span className="text-sm text-[#415A77]"></span>
  <div className="flex flex-col gap-2">
  {/* Punctuality */}
  <div>
    {typeof simulatedResults.punctuality === "string" ? (
      <span className="font-bold text-[#0D1B2A] whitespace-pre-line">
        {simulatedResults.punctuality}
      </span>
    ) : (
      <span className="font-bold text-[#0D1B2A]">
        {simulatedResults.punctuality}%
      </span>
    )}
  </div>

  {/* Cost */}
  <div>
    {typeof simulatedResults.cost === "string" ? (
      <span className="font-bold text-[#0D1B2A] whitespace-pre-line">
        {simulatedResults.cost}
      </span>
    ) : (
      <span className="font-bold text-[#0D1B2A]">
        ₹{simulatedResults.cost}
      </span>
    )}
  </div>
</div>

</div>

                  </TabsContent>
                </Tabs>
                
                <div className="mt-4 pt-4 border-t">
                  <Button 
                    className="w-full bg-[#415A77] hover:bg-[#1B263B]" 
                    disabled={Object.keys(schedule).length === 0}
                    onClick={() => {
                      // Calculate new results based on current schedule
                      const newPunctuality = currentResults.punctuality + (Object.keys(schedule).length * 0.3);
                      const newCost = currentResults.cost - (Object.keys(schedule).length * 1000);
                      setActiveScenario('simulated');
                    }}
                  >
                    <Play size={16} className="mr-2" />
                    Run Simulation
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Scenario Library */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[#0D1B2A]">Quick Actions</CardTitle>
                <CardDescription>Pre-built scenarios and optimizations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => {
                    // Auto-assign peak hour trains
                    const peakSlots = ['07:00-08:00', '08:00-09:00'];
                    const availableTrains = getUnassignedTrains().slice(0, 2);
                    const newSchedule = { ...schedule };
                    availableTrains.forEach((train, index) => {
                      if (peakSlots[index]) newSchedule[peakSlots[index]] = train;
                    });
                    setSchedule(newSchedule);
                  }}
                >
                  Peak Hour Optimization
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Maintenance Window
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Emergency Replacement
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => {
                    // Mark all trains as scheduled for cleaning
                    setCleaningSchedules(prev => 
                      prev.map(cs => ({ ...cs, status: 'scheduled' as any }))
                    );
                  }}
                >
                  <Sparkles size={16} className="mr-2" />
                  Schedule All Cleaning
                </Button>
              </CardContent>
            </Card>

            {/* Alerts & Warnings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[#0D1B2A] flex items-center gap-2">
                  <AlertTriangle size={20} />
                  Simulation Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {Object.keys(schedule).length === 0 && (
                  <div className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
                    No trains scheduled. Drag trains from the available pool to start building your schedule.
                  </div>
                )}
                {cleaningStats.pending > 5 && (
                  <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                    High number of trains pending cleaning ({cleaningStats.pending}). Consider prioritizing cleaning operations.
                  </div>
                )}
                {Object.keys(schedule).length > 0 && Object.keys(schedule).length < 6 && (
                  <div className="text-sm text-blue-600 bg-blue-50 p-3 rounded-lg">
                    Consider adding more trains to improve service frequency during peak hours.
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI vs Manual Comparison */}
        <Card>
          <CardHeader>
            <CardTitle className="text-[#0D1B2A]">AI Plan vs Manual Plan Comparison</CardTitle>
            <CardDescription>Side-by-side analysis of automated vs manual scheduling</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-medium text-[#0D1B2A] border-b border-[#415A77]/20 pb-2">AI Recommended Plan</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#415A77]">Efficiency Score</span>
                    <span className="font-bold text-green-600">94.7%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#415A77]">Optimization Time</span>
                    <span className="font-bold text-[#0D1B2A]">2.3 seconds</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#415A77]">Resource Utilization</span>
                    <span className="font-bold text-green-600">96.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#415A77]">Cleaning Efficiency</span>
                    <span className="font-bold text-green-600">92.8%</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-medium text-[#0D1B2A] border-b border-[#415A77]/20 pb-2">Current Manual Plan</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#415A77]">Efficiency Score</span>
                    <span className="font-bold text-yellow-600">{Object.keys(schedule).length > 0 ? Math.round(87.3 + Object.keys(schedule).length * 1.2) : 87.3}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#415A77]">Planning Time</span>
                    <span className="font-bold text-[#0D1B2A]">{Object.keys(schedule).length > 0 ? `${Math.round(45 - Object.keys(schedule).length * 2)} minutes` : '45 minutes'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#415A77]">Resource Utilization</span>
                    <span className="font-bold text-yellow-600">{Object.keys(schedule).length > 0 ? Math.round(89.4 + Object.keys(schedule).length * 0.8) : 89.4}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#415A77]">Cleaning Efficiency</span>
                    <span className="font-bold text-yellow-600">{Math.round(75 + (cleaningStats.complete || 0) * 3)}%</span>
                  </div>
                </div>
              </div>
            </div>
            
            {Object.keys(schedule).length > 0 && (
              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2 text-green-700 font-medium mb-2">
                  <TrendingUp size={16} />
                  Simulation Impact
                </div>
                <div className="text-sm text-green-600">
                  Your manual scheduling has improved efficiency by {Object.keys(schedule).length * 1.2}% compared to the baseline. 
                  {Object.keys(schedule).length >= 6 && " Excellent coverage during peak hours!"}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DndProvider>
  );
};