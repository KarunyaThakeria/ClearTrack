import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  MessageSquare, 
  Send, 
  Bot, 
  User, 
  ExternalLink,
  Zap,
  Clock,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'motion/react';

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  links?: Array<{ text: string; module: string }>;
  suggestions?: string[];
}

export const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Hello! I\'m your ClearTrack AI Assistant. I can help you with fleet management, analyze data, and answer questions about your metro operations. Try asking me something like "Which trains lack telecom clearance?" or "Show me mileage balancing status".',
      timestamp: new Date(),
      suggestions: [
        'Which trains lack telecom clearance?',
        'Show me mileage balancing status',
        'What\'s the impact if Train 102 is held back for maintenance?',
        'Generate punctuality report for today'
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickActions = [
    {
      icon: Clock,
      title: 'Fleet Status',
      description: 'Check current operational status',
      query: 'Show me current fleet status'
    },
    {
      icon: TrendingUp,
      title: 'Performance Metrics',
      description: 'View punctuality and efficiency',
      query: 'What are today\'s performance metrics?'
    },
    {
      icon: AlertTriangle,
      title: 'Critical Alerts',
      description: 'Show urgent issues',
      query: 'What critical alerts need attention?'
    },
    {
      icon: Zap,
      title: 'AI Recommendations',
      description: 'Get optimization suggestions',
      query: 'Give me AI recommendations for optimization'
    }
  ];

  const generateAIResponse = (userQuery: string): ChatMessage => {
    const query = userQuery.toLowerCase();
    let response = '';
    let links: Array<{ text: string; module: string }> = [];
    let suggestions: string[] = [];

    if (query.includes('telecom clearance') || query.includes('clearance')) {
      response = 'Based on current data, the following trains currently lack telecom clearance:\n\n• KMRL-002 (Petta Depot) - Pending since 2 days\n• KMRL-004 (Petta Depot) - Maintenance block\n• KMRL-012 (Aluva Depot) - Documentation pending\n\nRecommendation: Priority should be given to KMRL-002 as it has the longest pending duration.';
      links = [
        { text: 'View detailed fleet status', module: 'dashboard' },
        { text: 'Check AI Plan recommendations', module: 'ai-plan' }
      ];
      suggestions = [
        'What\'s the maintenance schedule for these trains?',
        'Show me depot occupancy status',
        'Generate clearance report'
      ];
    } else if (query.includes('mileage') || query.includes('balancing')) {
      response = 'Current mileage balancing status:\n\n✅ Balanced (±2000km): 18 trains\n⚠️ Needs attention: 7 trains\n\nHighest variance:\n• KMRL-005: +5,000km (requires reduced service)\n• KMRL-018: -4,200km (increase utilization)\n• KMRL-023: +3,800km (schedule maintenance)\n\nAI recommendation: Swap KMRL-005 with KMRL-018 for optimal balance.';
      links = [
        { text: 'View full mileage report', module: 'reports' },
        { text: 'Test scenario in simulator', module: 'simulator' }
      ];
      suggestions = [
        'What\'s the impact of swapping these trains?',
        'Show maintenance schedule conflicts',
        'Calculate cost savings'
      ];
    } else if (query.includes('train 102') || query.includes('maintenance')) {
      response = 'Impact analysis for holding KMRL-102 for maintenance:\n\n📊 Punctuality Impact: -2.3% (estimated)\n💰 Cost Impact: +₹15,000/day (replacement service)\n🎯 SLA Impact: 2 branding contracts affected\n🚇 Service Impact: Blue Line frequency reduced by 8%\n\nRecommendation: Schedule during off-peak hours (11 PM - 5 AM) to minimize impact.';
      links = [
        { text: 'Run detailed simulation', module: 'simulator' },
        { text: 'Check branding commitments', module: 'branding' }
      ];
      suggestions = [
        'What are alternative trains available?',
        'Show optimal maintenance window',
        'Calculate passenger impact'
      ];
    } else if (query.includes('performance') || query.includes('metrics')) {
      response = 'Today\'s performance metrics (as of 2:30 PM):\n\n🎯 Punctuality: 94.7% (Target: 95%)\n🚇 Fleet Utilization: 89.2%\n⏱️ Average Delay: 1.2 minutes\n🔧 Maintenance Compliance: 96.8%\n💼 SLA Compliance: 87.3%\n\nTrend: +1.5% improvement from yesterday\nPeak performance: 7-9 AM (97.1% punctuality)';
      links = [
        { text: 'View detailed dashboard', module: 'dashboard' },
        { text: 'Generate performance report', module: 'reports' }
      ];
      suggestions = [
        'What caused the delays today?',
        'Show route-wise performance',
        'Compare with last week'
      ];
    } else if (query.includes('critical') || query.includes('alerts')) {
      response = 'Current critical alerts requiring immediate attention:\n\n🚨 HIGH: KMRL-007 brake system inspection due\n⚠️ MEDIUM: KMRL-012 branding SLA below threshold\n⚠️ MEDIUM: Bay congestion at Petta Depot\n🔔 LOW: 3 routine maintenance reminders\n\nNext action: Schedule KMRL-007 inspection within 4 hours to maintain safety compliance.';
      links = [
        { text: 'View all alerts', module: 'dashboard' },
        { text: 'Check depot status', module: 'depot-heatmap' }
      ];
      suggestions = [
        'Schedule brake inspection now',
        'Show alternative trains for service',
        'Generate safety compliance report'
      ];
    } else if (query.includes('optimization') || query.includes('recommendations')) {
      response = 'AI optimization recommendations for next 24 hours:\n\n🎯 Fleet Efficiency:\n• Swap KMRL-015 ↔ KMRL-021 (saves 2.5 hours)\n• Advance KMRL-009 cleaning by 3 hours\n\n⚡ Energy Savings:\n• Route optimization: 12% reduction in dead runs\n• Stabling arrangement: 15% fewer shunting moves\n\n💰 Cost Impact: ₹18,000 daily savings\n📈 Expected punctuality: +2.8%';
      links = [
        { text: 'Apply recommendations', module: 'ai-plan' },
        { text: 'Test in simulator', module: 'simulator' }
      ];
      suggestions = [
        'What\'s the risk assessment?',
        'Show implementation timeline',
        'Calculate monthly savings'
      ];
    } else {
      response = 'I understand you\'re asking about metro operations. I can help you with:\n\n• Fleet status and health monitoring\n• Maintenance scheduling and planning\n• Performance analytics and reporting\n• Branding compliance tracking\n• Route optimization suggestions\n• Safety and operational alerts\n\nTry asking something more specific, or use one of the quick actions below!';
      suggestions = [
        'Show me today\'s fleet status',
        'What trains need maintenance?',
        'Check branding compliance',
        'Analyze depot occupancy'
      ];
    }

    return {
      id: Date.now().toString(),
      type: 'assistant',
      content: response,
      timestamp: new Date(),
      links,
      suggestions
    };
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickAction = (query: string) => {
    setInputValue(query);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleSuggestion = (suggestion: string) => {
    setInputValue(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0D1B2A] flex items-center gap-3">
            <MessageSquare className="text-[#415A77]" size={32} />
            Virtual AI Assistant
          </h1>
          <p className="text-[#415A77] mt-1">Intelligent support for metro operations and decision making</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Bot size={12} />
            Online
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Quick Actions */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A]">Quick Actions</CardTitle>
              <CardDescription>Common queries and operations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <motion.div
                    key={action.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Button
                      variant="outline"
                      className="w-full h-auto p-3 text-left hover:bg-[#415A77]/5"
                      onClick={() => handleQuickAction(action.query)}
                    >
                      <div className="flex items-start gap-3">
                        <Icon size={20} className="text-[#415A77] mt-0.5" />
                        <div>
                          <div className="font-medium text-[#0D1B2A] text-sm">{action.title}</div>
                          <div className="text-xs text-[#415A77]">{action.description}</div>
                        </div>
                      </div>
                    </Button>
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-[#0D1B2A]">AI Capabilities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-[#415A77]">Natural language queries</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-[#415A77]">Real-time data analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-[#415A77]">Predictive insights</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-[#415A77]">Module navigation</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="border-b">
              <CardTitle className="text-[#0D1B2A] flex items-center gap-2">
                <Bot size={20} />
                ClearTrack AI Assistant
              </CardTitle>
              <CardDescription>Ask questions about your metro operations</CardDescription>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 p-0">
              <ScrollArea className="h-[400px] p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex gap-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.type === 'user' 
                            ? 'bg-[#415A77] text-white' 
                            : 'bg-[#415A77]/10 text-[#415A77]'
                        }`}>
                          {message.type === 'user' ? <User size={16} /> : <Bot size={16} />}
                        </div>
                        <div className={`rounded-lg p-3 ${
                          message.type === 'user'
                            ? 'bg-[#415A77] text-white'
                            : 'bg-gray-50 text-[#0D1B2A]'
                        }`}>
                          <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                          
                          {/* Links */}
                          {message.links && message.links.length > 0 && (
                            <div className="mt-3 space-y-1">
                              {message.links.map((link, index) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  size="sm"
                                  className="text-xs h-6 gap-1"
                                >
                                  <ExternalLink size={10} />
                                  {link.text}
                                </Button>
                              ))}
                            </div>
                          )}
                          
                          {/* Suggestions */}
                          {message.suggestions && message.suggestions.length > 0 && (
                            <div className="mt-3">
                              <div className="text-xs text-[#415A77] mb-2">Try asking:</div>
                              <div className="space-y-1">
                                {message.suggestions.map((suggestion, index) => (
                                  <Button
                                    key={index}
                                    variant="ghost"
                                    size="sm"
                                    className="text-xs h-6 text-[#415A77] hover:bg-[#415A77]/10"
                                    onClick={() => handleSuggestion(suggestion)}
                                  >
                                    "{suggestion}"
                                  </Button>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          <div className="text-xs text-[#415A77] mt-2">
                            {message.timestamp.toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  
                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#415A77]/10 text-[#415A77] flex items-center justify-center">
                        <Bot size={16} />
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-[#415A77] rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-[#415A77] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-[#415A77] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
            </CardContent>

            {/* Input Area */}
            <div className="border-t p-4">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me about fleet status, maintenance, performance metrics..."
                  className="flex-1"
                />
                <Button 
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="bg-[#415A77] hover:bg-[#1B263B]"
                >
                  <Send size={16} />
                </Button>
              </div>
              <div className="text-xs text-[#415A77] mt-2">
                💡 Pro tip: Be specific in your queries for better results
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};